function Task({ name, description, date, done, onToggle, onButtonClick }) {
  return (
    <div className="task">
      <div className="title">
        <h3>{name}</h3>

        <input type="checkbox" checked={done} onChange={onToggle} />
      </div>

      <p>{description}</p>

      <h4>Tarefa criada em {date}</h4>

      <button onClick={onButtonClick}>Deletar</button>
    </div>
  );
}

export default Task;
