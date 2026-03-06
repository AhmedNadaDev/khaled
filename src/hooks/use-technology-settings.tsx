
import { useState } from "react"

export interface TechnologySettings {
  accessoriesTryon: {
    enabled: boolean
    productTypes: {
      earrings: boolean
      necklaces: boolean
      bracelets: boolean
      rings: boolean
      watches: boolean
      sunglasses: boolean
    }
  }
  makeupTryon: {
    enabled: boolean
    productTypes: {
      lipstick: boolean
      eyeshadow: boolean
      foundation: boolean
      blush: boolean
      mascara: boolean
      eyeliner: boolean
    }
  }
  shopTheLook: {
    enabled: boolean
  }
  findTheLook: {
    enabled: boolean
  }
  skinAnalysis: {
    enabled: boolean
    conditions: {
      acne: boolean
      wrinkles: boolean
      darkSpots: boolean
      redness: boolean
      dryness: boolean
      oiliness: boolean
    }
  }
}

const defaultSettings: TechnologySettings = {
  accessoriesTryon: {
    enabled: true,
    productTypes: {
      earrings: true,
      necklaces: true,
      bracelets: true,
      rings: true,
      watches: true,
      sunglasses: true,
    }
  },
  makeupTryon: {
    enabled: true,
    productTypes: {
      lipstick: true,
      eyeshadow: true,
      foundation: true,
      blush: true,
      mascara: true,
      eyeliner: true,
    }
  },
  shopTheLook: {
    enabled: true,
  },
  findTheLook: {
    enabled: true,
  },
  skinAnalysis: {
    enabled: true,
    conditions: {
      acne: true,
      wrinkles: true,
      darkSpots: true,
      redness: true,
      dryness: true,
      oiliness: true,
    }
  }
}

export function useTechnologySettings() {
  const [settings, setSettings] = useState<TechnologySettings>(defaultSettings)

  const updateSetting = (path: string[], value: boolean) => {
    setSettings(prev => {
      const newSettings = { ...prev }
      let current: any = newSettings

      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]]
      }

      current[path[path.length - 1]] = value
      return newSettings
    })
  }

  return {
    settings,
    updateSetting
  }
}
