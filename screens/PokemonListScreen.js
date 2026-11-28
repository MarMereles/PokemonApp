import React, { useCallback, useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getPokemonList } from "../services/pokemonService";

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
