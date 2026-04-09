import AsyncStorage from '@react-native-async-storage/async-storage';

import type { AppSettings, SavedPoem } from '../types/models';

const SAVED_POEMS_KEY = 'saved_poems_v1';
const SETTINGS_KEY = 'app_settings_v1';

export const defaultSettings: AppSettings = {
  backend_base_url: 'http://localhost:3000',
  ai_provider: {
    provider_name: 'OpenAI-compatible',
    base_url: '',
    model_name: '',
    api_key: '',
    is_enabled: false,
  },
};

export async function loadSavedPoems(): Promise<SavedPoem[]> {
  const raw = await AsyncStorage.getItem(SAVED_POEMS_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as SavedPoem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveSavedPoems(poems: SavedPoem[]): Promise<void> {
  await AsyncStorage.setItem(SAVED_POEMS_KEY, JSON.stringify(poems));
}

export async function loadSettings(): Promise<AppSettings> {
  const raw = await AsyncStorage.getItem(SETTINGS_KEY);

  if (!raw) {
    return {
      ...defaultSettings,
    };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return {
      backend_base_url: parsed.backend_base_url ?? defaultSettings.backend_base_url,
      ai_provider: {
        provider_name: parsed.ai_provider?.provider_name ?? defaultSettings.ai_provider.provider_name,
        base_url: parsed.ai_provider?.base_url ?? defaultSettings.ai_provider.base_url,
        model_name: parsed.ai_provider?.model_name ?? defaultSettings.ai_provider.model_name,
        api_key: parsed.ai_provider?.api_key ?? defaultSettings.ai_provider.api_key,
        is_enabled: parsed.ai_provider?.is_enabled ?? defaultSettings.ai_provider.is_enabled,
      },
    };
  } catch {
    return defaultSettings;
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}