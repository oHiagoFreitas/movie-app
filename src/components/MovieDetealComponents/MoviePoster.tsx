interface MoviePosterProps {
  poster: string;
  title: string;
}

export default function MoviePoster({ poster, title }: MoviePosterProps) {
  return (
    <div className="poster">
      <img src={poster} alt={title} />
    </div>
  );
}
