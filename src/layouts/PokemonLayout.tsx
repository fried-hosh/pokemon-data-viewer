import { Link, Outlet, useNavigate, useParams } from "react-router-dom";
import PokemonSearchForm from "../components/PokemonSearchForm";
import { pokemonJaNameMap, pokemonSearchMap } from "../lib/pokemonSearchMap";
import { useEffect } from "react";

const PokemonLayout = () => {
  const navigate = useNavigate();
  const { pokemonName } = useParams();

  const handleSearch = (name: string) => {
    if (!Object.hasOwn(pokemonSearchMap, name)) {
      return;
    }
    navigate(`/pokemon/${pokemonSearchMap[name]}`);
  };

  useEffect(() => {
    if (!pokemonName) {
      document.title = "PeekDex - Pokemon Data Viewer";
      return;
    }
    document.title = `${pokemonJaNameMap[pokemonName] ?? pokemonName} - PeekDex`;
  }, [pokemonName]);

  return (
    <div>
      <header
        className="grid grid-cols-[1fr_4fr] px-2
        bg-olive-350 dark:bg-(--code-bg)
      "
      >
        <Link to="/" className="self-center justify-self-start ml-2 font-bold  md:text-xl cursor-pointer">
          <span className="text-olive-700 dark:text-amber-50">Peek</span>
          <span className="text-(--accent)">Dex</span>
        </Link>
        <div className="justify-self-end">
          <PokemonSearchForm onSearch={handleSearch} />
        </div>
      </header>

      <Outlet />
    </div>
  );
};

export default PokemonLayout;
