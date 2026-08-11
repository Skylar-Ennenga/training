"use client";
import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

type Pokemon = {
  name: string;
  id: number;
  height: number;
  weight: number;
  sprites: { front_default: string | null };
};

const PokemonPage = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<Pokemon | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [pokemonName, setPokemonName] = useState("");

  async function getPokemon(pokemon: string) {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;
    setStatus("loading");
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
      setStatus("success");
      console.log(result);
    } catch (error) {
      setStatus("error");
      setErrorMsg(String(error));
      console.error(String(error));
    }
  }

  const handleGetPokemonGood = (pokemonName: string) => {
    if (!pokemonName) {
      setStatus("error");
      setErrorMsg("Please enter a Pokémon name.");
      return;
    }
    getPokemon(pokemonName);
  };

  return (
    <>
      <div>
        <h1>Pokemon Search</h1>
        <input
          type="text"
          placeholder="Enter a Pokémon name"
          value={pokemonName}
          onChange={(e) => setPokemonName(e.target.value)}
        ></input>
        <button onClick={() => handleGetPokemonGood(pokemonName)}>
          Get Pokemon
        </button>
        {status === "loading" && <p>Loading...</p>}
        {status === "error" && <p>{errorMsg}</p>}
        {status === "success" && (
          <>
            <p>Pokemon Name: {data?.name}</p>
            <p>Pokemon ID: {data?.id}</p>
            <p>Pokemon Height: {data?.height}</p>
            <p>Pokemon Weight: {data?.weight}</p>
            {data?.sprites.front_default && (
              <img src={data.sprites.front_default} alt={data.name} />
            )}
          </>
        )}
      </div>
    </>
  );
};

export default PokemonPage;
