import React from 'react';

/**
 * Форма добавления новых часов
 */
class WatchForm extends React.Component {
  state = {
    name: '',
    offset: ''
  };

  handleSubmit = (e) => {
    e.preventDefault();
    this.props.onAdd(this.state);
    this.setState({ name: '', offset: '' });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} className="watch-form">
        <input
          placeholder="Название"
          value={this.state.name}
          onChange={(e) => this.setState({ name: e.target.value })}
        />

        <input
          placeholder="Временная зона"
          value={this.state.offset}
          onChange={(e) => this.setState({ offset: e.target.value })}
        />

        <button type="submit">Добавить</button>
      </form>
    );
  }
}

export default WatchForm;
