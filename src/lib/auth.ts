import { NextRequest } from "next/server";
import { supabase } from "@/lib/supabase"

export const getAuthUser = async (request: NextRequest) => {
  const authHeader = request.headers.get('Authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('Error: No Bearer token found in header');
    return null;
  }

  const token = authHeader.split(' ')[1];

  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);

    // ログ②：Supabaseからエラーが返ってきているか？
    if (error) {
      console.log('supabase Auth Error:', error.message);
      return null;
    }

    // ログ③：ユーザーが見つかったか？
    console.log('User found:', user?.id);
    return user;
  } catch (err) {
    console.log('Unexpected Error:', err);
    return null;
  }
};