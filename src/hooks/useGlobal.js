import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function useGlobal() {
  const rowId = import.meta.env.VITE_GLOBAL_ROW_ID;
  const [global, setGlobal] = useState(null);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("global_content")
        .select("*")
        .eq("id", rowId)
        .single();

      if (error) console.error(error);
      setGlobal(data);
    }
    load();
  }, [rowId]);

  return global;
}
