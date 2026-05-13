import { create } from "zustand";
import { persist } from "zustand/middleware";
import { supabase } from "../lib/supabase";


export const useTrabajadores = create(persist(set => ({
    trabajadores: [],
    loading: false,
    fetchTrabajadores: async () => {
        set({ loading: true })

        const { data, error } = await supabase.from("trabajadores").select("*")
        if (error) {
            console.log(error)
            set({ loading: false })
            return
        }
        set({
            loading: false,
            trabajadores: data
        })
    }



})))