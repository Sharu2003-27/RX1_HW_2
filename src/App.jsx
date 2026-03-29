import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  addProfile,
  removeProfile,
  calculateAverageAge,
} from "./actionCreators";
import store from "./store";

function App() {
  const [addId, setAddId] = useState("");
  const [addName, setAddName] = useState("");
  const [addAge, setAddAge] = useState("");
  const [removeId, setRemoveId] = useState("");

  const profiles = useSelector((state) => state.profiles);
  const averageAge = useSelector((state) => state.averageAge);
  const dispatch = useDispatch();

  const updateAverageAge = () => {
    const state = store.getState();
    console.log("Current Average Age:", state.averageAge);
  };

  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      updateAverageAge(); 
    });

    dispatch(calculateAverageAge());

    return () => unsubscribe();
  }, [dispatch]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!addId || !addName || !addAge) return;
    dispatch(
      addProfile({
        id: Number(addId),
        name: addName,
        age: Number(addAge),
      })
    );
    dispatch(calculateAverageAge());
    setAddId("");
    setAddName("");
    setAddAge("");
  };

  const handleRemoveSubmit = (e) => {
    e.preventDefault();
    if (!removeId) return;
    dispatch(removeProfile(Number(removeId)));
    dispatch(calculateAverageAge());
    setRemoveId("");
  };

  return (
    <div>
      <h1>Add Profile</h1>
      <form onSubmit={handleAddSubmit}>
        <input
          type="number"
          value={addId}
          placeholder="ID"
          onChange={(e) => setAddId(e.target.value)}
        />
        {" "}
        <input
          type="text"
          value={addName}
          placeholder="Name"
          onChange={(e) => setAddName(e.target.value)}
        />
        {" "}
        <input
          type="number"
          value={addAge}
          placeholder="Age"
          onChange={(e) => setAddAge(e.target.value)}
        />
        {" "}
        <button type="submit">Add Profile</button>
      </form>

      <h1>Remove Profile</h1>
      <form onSubmit={handleRemoveSubmit}>
        <input
          type="number"
          value={removeId}
          placeholder="ID"
          onChange={(e) => setRemoveId(e.target.value)}
        />
        {" "}
        <button type="submit">Remove Profile</button>
      </form>

      <ul>
        {profiles.map((p) => (
          <li key={p.id}>
            {p.id}. {p.name} ({p.age} years old)
          </li>
        ))}
      </ul>

      <p>Average Age: {averageAge.toFixed(2)}</p>
    </div>
  );
}

export default App;
