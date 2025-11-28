import { Link } from "react-router-dom";

export default function CharacterCard({ character }) {
  return (
    <article className="card">
      <img src={character.image} alt={character.name} />
      <h3 className="title"> {character.name}</h3>
      <p className="meta">
        <strong>Status:</strong> {character.status}
        <br />
        <strong>Species:</strong> {character.species}
        <br />
      </p>
      <Link to={`/characters/${character.id}`} className="btn">
        View Details
      </Link>
    </article>
  );
}
