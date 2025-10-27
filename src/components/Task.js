import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/actions';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.description);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
  };

  const handleEdit = () => {
    if (isEditing) {
      dispatch(editTask(task.id, editText));
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setEditText(task.description);
    setIsEditing(false);
  };

  return (
    <div style={styles.taskContainer}>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={handleToggle}
        style={styles.checkbox}
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          style={styles.editInput}
          autoFocus
        />
      ) : (
        <span style={{
          ...styles.taskText,
          ...(task.isDone && styles.completedTask)
        }}>
          {task.description}
        </span>
      )}
      
      <div style={styles.actions}>
        <button 
          onClick={handleEdit}
          style={isEditing ? styles.saveButton : styles.editButton}
        >
          {isEditing ? 'Save' : 'Edit'}
        </button>
        
        {isEditing && (
          <button onClick={handleCancel} style={styles.cancelButton}>
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

const styles = {
  taskContainer: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px',
    margin: '5px 0',
    border: '1px solid #eee',
    borderRadius: '4px',
    backgroundColor: 'white'
  },
  checkbox: {
    marginRight: '10px',
    transform: 'scale(1.2)'
  },
  taskText: {
    flex: 1,
    fontSize: '16px'
  },
  completedTask: {
    textDecoration: 'line-through',
    color: '#888'
  },
  editInput: {
    flex: 1,
    padding: '5px',
    border: '1px solid #007bff',
    borderRadius: '4px',
    fontSize: '16px'
  },
  actions: {
    display: 'flex',
    gap: '5px'
  },
  editButton: {
    padding: '5px 10px',
    backgroundColor: '#ffc107',
    color: 'black',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  saveButton: {
    padding: '5px 10px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  cancelButton: {
    padding: '5px 10px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default Task;