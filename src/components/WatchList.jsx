import React from 'react';
import Watch from './Watch';

/**
 * Список добавленных часов
 */
class WatchList extends React.Component {
  render() {
    const { watches, onRemove } = this.props;

    return (
      <div className="watch-list">
        {watches.map(watch => (
          <Watch
            key={watch.id}
            {...watch}
            onRemove={onRemove}
          />
        ))}
      </div>
    );
  }
}

export default WatchList;
