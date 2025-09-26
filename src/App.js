import {useState} from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];


export default function App() {
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friends, setFriends] = useState(initialFriends);
  const [selectedFriend, setSelectedFriend] = useState(null);
 
  function handleShowAddFriend() {
    setShowAddFriend(prev => !prev);
  }

  function handleAddFriend(friend) {
    setFriends((friends) => [...friends, friend]);
  }

  function handleSplitBill(value) {
    setFriends(friends => friends.map((friend) =>
      friend.id === selectedFriend.id? {...friend, balance: friend.balance + value}: friend
    )
  );
  setSelectedFriend(null);
  }

  return (
    <div className="app">
      <div className="sidebar">
         <List friends={friends} setSelectedFriend={setSelectedFriend} selectedFriend={selectedFriend}/>
         {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} setShowAddFriend={setShowAddFriend} selectedFriend={selectedFriend}/>} 
         <Button onClick={handleShowAddFriend }>
           {showAddFriend? "Close": "Add friend"}
         </Button>  
      </div>
      {selectedFriend && <FormSplitBill  selectedFriend={selectedFriend} onSplitBill={handleSplitBill}

      />}
    </div>
  )
}

function List({friends, setSelectedFriend, selectedFriend}) {
  return (
    <div>
      <ul>
        {friends.map((friend) => (
          <Friend 
            key={friend.id} 
            image={friend.image} 
            name={friend.name} 
            balance={friend.balance} 
            id={friend.id} 
            setSelectedFriend={setSelectedFriend} 
            selectedFriend={selectedFriend} 
          />
        ))}
      </ul>
    </div>
  )
}

function Friend({id, image, name, balance, setSelectedFriend, selectedFriend}) {
  const isSelected = selectedFriend?.id === id;

  function handleClick() {
    setSelectedFriend((selected) => selected?.id === id? null: {
      id: id,
      name: name,
      image: image,
      balance: balance
    } )
  }

  return(
    <li key={id} className={isSelected? "selected": ""}>
      <img src={image} alt="friend" />
      <h3>{name}</h3>
      {balance < 0 && (
        <p className="red">
          You owe {name} {Math.abs(balance)}$
        </p>
      )}

      {balance > 0 && (
        <p className="green">
          {name} owes you {Math.abs(balance)}$
        </p>
      )}

      {balance === 0 && 
      <p>
        You and {name} are even
      </p>
      }
      <Button onClick={handleClick}>
        {isSelected? "Close": "Select"}
      </Button>
    </li>
  )
}

function Button({children, onClick}) {
  return (<button className="button" onClick={onClick}>{children}</button>)
}


function FormAddFriend({onAddFriend, setShowAddFriend}) { 
  const [friendName, setFriendName] = useState("");
  const [friendImage, setFriendImage] = useState("https://i.pravatar.cc/48");

  function handleFriendName(e) {
    const newName = e.target.value;
    setFriendName(newName);
  }

  function handleFriendImage(e) {
    const newImage = e.target.value;
    setFriendImage(newImage);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if(!friendImage || !friendName) return;
    const id = crypto.randomUUID();
    const newFriend = {
      id: id,
      name: friendName,
      image: `${friendImage}?=${id}`,
      balance: 0,
    }
    onAddFriend(newFriend);
    setShowAddFriend(prev => !prev);
  }

  return(
    <form className="form-add-friend" onSubmit={handleSubmit}>
        <label>👫Friend name</label>
        <input type="text" onChange={handleFriendName} value={friendName}/>
        <label >🖼️Image URL</label>
        <input type="text" onChange={handleFriendImage} value={friendImage}/>
        <Button>Add</Button>
    </form> 
  )
}

function FormSplitBill({selectedFriend, onSplitBill}) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill? bill - paidByUser: "";
  const [whoIsPaying, setWhoIsPaying] = useState('user')


  function handleBill(event) {
    const newBill = Number(event.target.value);
    setBill(newBill);
  }

  function handlePaidByUser(event) {
    const newPaidByUser = Number(event.target.value);
    setPaidByUser(newPaidByUser > bill? paidByUser: newPaidByUser);
  }

  function handleWhoIsPaying(event) {
    const newWhoIsPaying = event.target.value;
    setWhoIsPaying(newWhoIsPaying)
  } 

  function handleSubmit(e) {
    e.preventDefault();

    if(!bill || !paidByUser) return;

    onSplitBill(whoIsPaying === 'user'? paidByFriend: -paidByUser); //IF POSITIVE ITS ADDED TO YOUR BALANCE IF ITS NEGATIVE IT IS SUBTRACTED FROM YOUR BALANCE
  }
  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>split a bill with {selectedFriend.name}</h2>
      <label>💵Bill value</label>
      <input type="text"  value={bill} onChange={handleBill}/>
      <label>🧍Your expense</label>
      <input type="text" value={paidByUser} onChange={handlePaidByUser}/>
      <label>👫{selectedFriend.name}'s expense</label>
      <input type="text" value={paidByFriend}/>
      <label>☺️Who is paying</label>
      <select value={whoIsPaying} onChange={handleWhoIsPaying}>
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  )
}