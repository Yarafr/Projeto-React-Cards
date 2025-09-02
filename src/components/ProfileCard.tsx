interface ProfileCardProps {
    key: number;
    imageUrl: string;
    name: string;
    title: string;
    gitlink: string;
    style: any;
  }
  
  function ProfileCard({ name, title, imageUrl, gitlink}: ProfileCardProps) {
    return (
      <div className="card">
        <img src={imageUrl} alt={`Foto de ${name}`} className="card-img" style={{
          width: '150px',
          height: '150px',
          objectFit: 'cover',
          borderRadius: '50%'
        }}
      />
        <h2>{name}</h2>
        <p>{title}</p>
        <a href={gitlink} target="_blank">{gitlink}</a>
      </div>
    );
  }
  
  export default ProfileCard;