import { createClient } from "https://esm.sh/@supabase/supabase-js@2";


Deno.serve(async (req) => {

  try {

    const { phone } = await req.json();


    if (!phone) {

      return new Response(
        JSON.stringify({
          error: "Phone number required",
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

    }



    const supabaseAdmin =
      createClient(

        Deno.env.get(
          "SUPABASE_URL"
        ) ?? "",

        Deno.env.get(
          "SUPABASE_SERVICE_ROLE_KEY"
        ) ?? "",

        {
          auth: {
            autoRefreshToken: false,
            persistSession: false,
          },
        }

      );



    const {
      data: users,
      error,
    } =
      await supabaseAdmin.auth.admin.listUsers();



    if (error) {

      throw error;

    }



    const exists =
      users.users.some(
        (user) =>
          user.phone === phone
      );



    return new Response(

      JSON.stringify({
        exists,
      }),

      {
        status: 200,

        headers: {
          "Content-Type": "application/json",
        },

      }

    );


  } catch (error) {


    return new Response(

      JSON.stringify({
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      }),

      {
        status: 500,

        headers: {
          "Content-Type": "application/json",
        },

      }

    );

  }

});