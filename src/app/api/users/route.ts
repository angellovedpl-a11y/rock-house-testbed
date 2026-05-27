import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id');

  const { data } = await supabase
    .from('users')
    .select('*')
    .eq('id', id)
    .single();

  return NextResponse.json(data);
}
