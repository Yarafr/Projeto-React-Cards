import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  const profilesData = [
    {   
        id: 1,
        imageUrl: 'https://avatars.githubusercontent.com/u/126813502?v=4',
        name: 'Yara Fernandes',
        title: 'Estudante de TI e integrante do projeto Protect +.',
        gitlink: "https://github.com/yarafr"
      },
      
    {
        id: 2,
        imageUrl: 'https://avatars.githubusercontent.com/u/131409431?v=4',
        name: 'João Pedro Abrantes de Carvalho',
        title: 'Membro do projeto Protect + e N2.',
        gitlink: "https://github.com/trodat3"
    },
    {
        id: 3,
        imageUrl: 'https://avatars.githubusercontent.com/u/164879803?v=4',
        name: 'Levi Luz Sousa',
        title: 'Membro do nosso grupo no projeto Protect +.',
        gitlink: "https://github.com/livaibrr"
    }
];

  return (
    <div className="App">
      <h1>Atividade de Desenvolvimento de Software para Web</h1>
      <div className="profiles-container">
        {profilesData.map(profile => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            title={profile.title}
            imageUrl={profile.imageUrl}
            gitlink={profile.gitlink}
          />
        ))}
      </div>
    </div>
  );
}

export default App;