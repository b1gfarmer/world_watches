import React from 'react';
import './App.css';
import WatchForm from './components/WatchForm';
import WatchList from './components/WatchList';

/**
 * Корневой компонент приложения мировых часов
 */
class App extends React.Component {
  state = {
    watches: []
  };

  addWatch = (watch) => {
    this.setState((prev) => ({
      watches: [...prev.watches, { ...watch, id: Date.now() }]
    }));
  };

  removeWatch = (id) => {
    this.setState((prev) => ({
      watches: prev.watches.filter(w => w.id !== id)
    }));
  };

  render() {
    return (
      <div className="app">
        <WatchForm onAdd={this.addWatch} />
        <WatchList
          watches={this.state.watches}
          onRemove={this.removeWatch}
        />
      </div>
    );
  }
}

export default App;
