// ==== Helper Functions ====
function toHex(buf) {
  return Array.from(buf)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

function fromHex(hex) {
  if (hex.startsWith("0x") || hex.startsWith("0X")) hex = hex.slice(2);
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++)
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  return bytes;
}

function writeInt32BE(n) {
  const arr = new Uint8Array(4);
  new DataView(arr.buffer).setUint32(0, n >>> 0);
  return arr;
}

function writeInt32BESigned(n) {
  const arr = new Uint8Array(4);
  new DataView(arr.buffer).setInt32(0, n | 0);
  return arr;
}

function encodeDatetime(year, month, day, hour, minute) {
  const yearOffset = year - 2025;
  if (yearOffset < 0 || yearOffset > 15)
    throw new Error("Year offset out of range (0..15)");
  let bits = 0;
  bits = (bits << 4) | (yearOffset & 0x0f);
  bits = (bits << 4) | (month & 0x0f);
  bits = (bits << 5) | (day & 0x1f);
  bits = (bits << 5) | (hour & 0x1f);
  bits = (bits << 6) | (minute & 0x3f);
  const arr = new Uint8Array(3);
  arr[0] = (bits >>> 16) & 0xff;
  arr[1] = (bits >>> 8) & 0xff;
  arr[2] = bits & 0xff;
  return arr;
}

function decodeDatetime(bytes3) {
  const bits = (bytes3[0] << 16) | (bytes3[1] << 8) | bytes3[2];
  let tmp = bits;
  const minute = tmp & 0x3f;
  tmp >>>= 6;
  const hour = tmp & 0x1f;
  tmp >>>= 5;
  const day = tmp & 0x1f;
  tmp >>>= 5;
  const month = tmp & 0x0f;
  tmp >>>= 4;
  const yearOffset = tmp & 0x0f;
  return { year: 2025 + yearOffset, month, day, hour, minute };
}

// ==== Encode ====
function encodePacket(data) {
  const parts = [];
  parts.push(data.header & 0xff);

  // Lon / Lat
  parts.push(...writeInt32BE(Math.round(data.lon * 1e6)));
  parts.push(...writeInt32BESigned(Math.round(data.lat * 1e6)));

  // Speed + Heading
  parts.push(data.speed & 0xff);
  parts.push(data.heading & 0xff);

  // Time
  parts.push(
    ...encodeDatetime(data.year, data.month, data.day, data.hour, data.minute),
  );

  // RPM1 + RPM2
  parts.push((data.rpm1 >> 8) & 0xff, data.rpm1 & 0xff);
  parts.push((data.rpm2 >> 8) & 0xff, data.rpm2 & 0xff);

  // Sensor field sesuai header
  if ([0x04, 0x05, 0x08, 0x0a, 0x0b].includes(data.header))
    parts.push(data.windSpeed & 0xff);

  if ([0x04, 0x06, 0x08, 0x09, 0x0b].includes(data.header))
    parts.push(data.temperature & 0xff);

  if ([0x04, 0x07, 0x09, 0x0a, 0x0b].includes(data.header))
    parts.push(data.humidity & 0xff);

  if (data.header === 0x0b || data.header === 0x0c)
    parts.push(data.fuel & 0xff);

  if (data.header === 0x0d) parts.push(data.tamper & 0xff);

  return toHex(new Uint8Array(parts));
}

// ==== Decode ====
function decodePacket(hex) {
  const bytes = fromHex(hex);
  const view = new DataView(bytes.buffer);

  let idx = 0;
  const header = bytes[idx++];

  const lon = view.getUint32(idx, false) / 1e6;
  idx += 4;
  const lat = view.getInt32(idx, false) / 1e6;
  idx += 4;
  const speed = bytes[idx++];
  const heading = bytes[idx++];
  const dt = decodeDatetime(bytes.slice(idx, idx + 3));
  idx += 3;

  const rpm1 = (bytes[idx++] << 8) | bytes[idx++];
  const rpm2 = (bytes[idx++] << 8) | bytes[idx++];

  let windSpeed, temperature, humidity, fuel, tamper;

  if ([0x04, 0x05, 0x08, 0x0a, 0x0b].includes(header)) windSpeed = bytes[idx++];

  if ([0x04, 0x06, 0x08, 0x09, 0x0b].includes(header))
    temperature = bytes[idx++];

  if ([0x04, 0x07, 0x09, 0x0a, 0x0b].includes(header)) humidity = bytes[idx++];

  if (header === 0x0b || header === 0x0c) fuel = bytes[idx++];

  if (header === 0x0d) tamper = bytes[idx++];

  return {
    header,
    lon,
    lat,
    speed,
    heading,
    ...dt,
    rpm1,
    rpm2,
    windSpeed,
    temperature,
    humidity,
    fuel,
    tamper,
  };
}

const sample = {
  header: 0x0a, // sesuai format: lon;lat;speed;heading;time;rpm1;rpm2
  lon: 108.456389,
  lat: -8.234123,
  speed: 14,
  heading: 123,
  year: 2025 + 14, // = 2039
  month: 12,
  day: 30,
  hour: 23,
  minute: 59,
  rpm1: 896,
  rpm2: 3000,
  windSpeed: 8,
  temperature: 49,
  humidity: 59,
};

const hex = encodePacket(sample);
console.log("HEX:", hex);
console.log(
  "DECODED:",
  decodePacket("04065ea8b3ffa0934d0000086a8700000000021c44"),
);
