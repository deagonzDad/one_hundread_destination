import type { APIRoute, GetStaticPaths } from "astro";
import { CONTINENT_IDS, getContinentJson } from "../../data/destinations";
import type { ContinentId } from "../../data/destinations/types";

export const getStaticPaths: GetStaticPaths = () => {
  return CONTINENT_IDS.map((continent) => ({
    params: { continent },
    props: { sourceContinent: continent },
  }));
};

export const GET: APIRoute = ({ props }) => {
  const { sourceContinent } = props as { sourceContinent: ContinentId };
  return new Response(JSON.stringify(getContinentJson(sourceContinent)), {
    headers: { "Content-Type": "application/json" },
  });
};
