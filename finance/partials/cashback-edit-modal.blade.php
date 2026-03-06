{{-- ✅ OPTIMASI: Partial untuk modal edit cashback (lazy loading) --}}
<div class="modal fade" id="editModal" tabindex="-1" role="dialog" aria-labelledby="editModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-lg" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title">Edit Cashback</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                <form action="{{ route('cashback.update', $cashback->cashback_id) }}" method="POST">
                    @csrf
                    @method('PUT')

                    <div class="row">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label for="tgl_pengajuan">Tanggal Pengajuan</label>
                                <input type="date" class="form-control" id="tgl_pengajuan" name="tgl_pengajuan" value="{{ $cashback->tgl_pengajuan ? $cashback->tgl_pengajuan->format('Y-m-d') : '' }}" required>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label for="tgl_pembayaran">Tanggal Pembayaran</label>
                                <input type="date" class="form-control" id="tgl_pembayaran" name="tgl_pembayaran" value="{{ $cashback->tgl_pembayaran ? $cashback->tgl_pembayaran->format('Y-m-d') : '' }}" required>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-6">
                            <div class="form-group">
                                <label for="invoice">Invoice</label>
                                @php
                                $selectedInvoices = collect($cashback->invoice)->pluck('invoice_id')->toArray();
                                @endphp
                                <select name="invoice_id[]" class="form-control mt-2 kapal-select text-wrap" required multiple>
                                    <option value="">Pilih Invoice</option>
                                    @foreach ($Invoice as $value)
                                    <option value="{{ $value->invoice_id }}" @if(in_array($value->invoice_id, $selectedInvoices)) selected @endif>
                                        {{ $value->invoice_no }}
                                    </option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="keterangan">Keterangan</label>
                                <input type="text" class="form-control" id="keterangan" name="keterangan" value="{{ $cashback->keterangan }}">
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="form-group">
                                <label for="usercashback_id">Customer</label>
                                <select name="usercashback_id" class="form-control mt-2" required>
                                    <option value="">pilih user</option>
                                    @foreach ($usercashback as $value)
                                    <option value="{{ $value->id }}" @if($value->id == $cashback->usercashback_id) selected @endif>
                                        {{ $value->name }}
                                    </option>
                                    @endforeach
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="nominal">Nominal</label>
                                <input type="number" class="form-control" id="nominal" name="nominal" value="{{ $cashback->nominal }}" required>
                            </div>
                            <div class="form-group">
                                <label for="jenis_pengajuan">Jenis Pengajuan</label>
                                <select name="jenis_pengajuan" class="form-control mt-2" required>
                                    <option value="">pilih jenis</option>
                                    <option value="CASH BACK VMS" @if($cashback->jenis_pengajuan == 'CASH BACK VMS') selected @endif>Cashback VMS</option>
                                    <option value="CASH BACK AIRTIME" @if($cashback->jenis_pengajuan == 'CASH BACK AIRTIME') selected @endif>Cashback Airtime</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary w-100">Update Cashback</button>
                </form>
            </div>
        </div>
    </div>
</div>
