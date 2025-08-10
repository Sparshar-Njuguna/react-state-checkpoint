import React from 'react';
import './App.css';

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: 'Abbie Coder',
        bio: 'Passionate about creative tech and backend wizardry.',
        imgSrc: 'https://via.placeholder.com/150',
        profession: 'Full-Stack Developer'
      },
      shows: false,
      mountedTime: 0
    };
  }

  toggleShow = () => {
    this.setState(prevState => ({ shows: !prevState.shows }));
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <h1>React State Checkpoint</h1>
        <button onClick={this.toggleShow}>
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {shows && (
          <div style={{ marginTop: '20px' }}>
            <img src={person.imgSrc} alt="Profile" />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <p><strong>Profession:</strong> {person.profession}</p>
          </div>
        )}

        <p>⏱️ Time since mount: {mountedTime} seconds</p>
      </div>
    );
  }
}

export default App;

