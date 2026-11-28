import React, { useCallback, useEffect, useState } from "react";
import { getPokemonList } from "../services/pokemonService";
import {SPRITES_BASE_URL} from "../constants/api";
const loadPokemon = useCallback(async () => {
  setLoading(true);
  setError("");
  try {
    const data = await getPokemonList();
    setPokemon(data);
  } catch (e) {
    setPokemon([]);
    setError(`No se pudo cargar: ${e.message}`);
  } finally {
    setLoading(false);
  }
}, []);
