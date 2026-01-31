import React from 'react';

/**
 * Компонент часов с собственным таймером
 */
class Watch extends React.Component {
  state = {
    time: new Date()
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  getTimeWithOffset() {
    const { offset } = this.props;
    const localTime = this.state.time;
    const utc = localTime.getTime() + localTime.getTimezoneOffset() * 60000;
    return new Date(utc + offset * 3600000);
  }

  render() {
    const { name, onRemove, id } = this.props;
    const time = this.getTimeWithOffset();

    return (
      <div className="watch">
        <button onClick={() => onRemove(id)}>✖</button>
        <h3>{name}</h3>
        <div>
          {time.toLocaleTimeString()}
        </div>
      </div>
    );
  }
}

export default Watch;
