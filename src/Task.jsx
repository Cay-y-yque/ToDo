import { useState } from "react";

function Task({ name, desciption, date }) {
  //O estado da task vai ser se ela já foi concluída ou não
  const [done, setDone] = useState("");

  function changeChecked() {
    setDone(!state);
  }

  return (
    <div>
      <div>
        <h4>
          {name}
        </h4>

        <input type="checkbox" checked={done} onClick={changeChecked} />
      </div>

      <p>
        {desciption}
      </p>

      <p>
        {date}
      </p>
    </div>
  )

}

export default Task;
