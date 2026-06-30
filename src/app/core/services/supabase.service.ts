import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  readonly client: SupabaseClient;

  constructor() {
    this.client = createClient(environment.supabaseUrl, environment.supabaseAnonKey);
  }

  get isConfigured(): boolean {
    return (
      environment.supabaseUrl !== 'YOUR_SUPABASE_URL' &&
      environment.supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY'
    );
  }
}
