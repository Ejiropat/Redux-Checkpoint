import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/actions';

const ListTask = () => {
  const tasks = useSelector(state => state.tasks);
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'done':
        return task.isDone;
      case 'not':
        return !task.isDone;
      default:
        return true;
    }
  });

  const getFilterButtonStyle = (filterType) => ({
    ...styles.filterButton,
    ...(filter === filterType && styles.activeFilter)
  });

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>Tasks ({filteredTasks.length})</h2>
        <div style={styles.filterContainer}>
          <span style={styles.filterLabel}>Filter: </span>
          <button 
            onClick={() => dispatch(setFilter('all'))}
            style={getFilterButtonStyle('all')}
          >
            All
          </button>
          <button 
            onClick={() => dispatch(setFilter('done'))}
            style={getFilterButtonStyle('done')}
          >
            Done
          </button>
          <button 
            onClick={() => dispatch(setFilter('not'))}
            style={getFilterButtonStyle('not')}
          >
            Not Done
          </button>
        </div>
      </div>

      <div style={styles.tasksList}>
        {filteredTasks.length === 0 ? (
          <p style={styles.noTasks}>No tasks found</p>
        ) : (
          filteredTasks.map(task => (
            <Task key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  filterContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  filterLabel: {
    fontWeight: 'bold'
  },
  filterButton: {
    padding: '8px 16px',
    border: '1px solid #007bff',
    backgroundColor: 'white',
    color: '#007bff',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  activeFilter: {
    backgroundColor: '#007bff',
    color: 'white'
  },
  tasksList: {
    minHeight: '100px'
  },
  noTasks: {
    textAlign: 'center',
    color: '#888',
    fontStyle: 'italic'
  }
};

export default ListTask;