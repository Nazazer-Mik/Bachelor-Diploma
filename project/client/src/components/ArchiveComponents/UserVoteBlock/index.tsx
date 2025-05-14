import "./styles.scss";

interface Props {
  title: string;
  vote: number;
}

export default function UserVoteBlock({ title, vote }: Props) {
  return (
    <div className="user-vote-block">
      <p>{title}</p>
      <div className="bg-filler" style={{ right: `${100 - vote}%` }} />
      <p>{vote}%</p>
    </div>
  );
}
