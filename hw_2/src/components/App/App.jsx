import ViewUsers from "../ViewUsers/ViewUsers";
import toni from "../../assets/imgs/toni.webp";
import steve from "../../assets/imgs/stive.webp";
import natasha from "../../assets/imgs/natasha.webp";
import thor from "../../assets/imgs/thor.webp";
import bruce from "../../assets/imgs/bruce.webp";
import clint from "../../assets/imgs/clint.webp";
import wanda from "../../assets/imgs/wanda.webp";
import sam from "../../assets/imgs/sem.webp";
import bucky from "../../assets/imgs/strenj.webp";
import peter from "../../assets/imgs/peter.webp";
import strange from "../../assets/imgs/thor.webp";
import tchalla from "../../assets/imgs/tchala.webp";
import carol from "../../assets/imgs/carol.webp";
import scott from "../../assets/imgs/scott.webp";
import quill from "../../assets/imgs/quill.webp";
import gamora from "../../assets/imgs/gamora.webp";
import nick from "../../assets/imgs/nick.webp";
import vision from "../../assets/imgs/vision.webp";
import loki from "../../assets/imgs/loki.webp";
import pepper from "../../assets/imgs/peper.webp";
import "./App.css";

const users = [
  { id: 1, name: "Tony Stark", age: 48, city: "New York", avatar: toni },
  { id: 2, name: "Steve Rogers", age: 105, city: "Brooklyn", avatar: steve },
  { id: 3, name: "Natasha Romanoff", age: 39, city: "Moscow", avatar: natasha },
  { id: 4, name: "Thor Odinson", age: 1500, city: "Asgard", avatar: thor },
  { id: 5, name: "Bruce Banner", age: 49, city: "New York", avatar: bruce },
  { id: 6, name: "Clint Barton", age: 45, city: "Waverly", avatar: clint },
  { id: 7, name: "Wanda Maximoff", age: 30, city: "Sokovia", avatar: wanda },
  { id: 8, name: "Sam Wilson", age: 41, city: "Louisiana", avatar: sam },
  { id: 9, name: "Bucky Barnes", age: 107, city: "Brooklyn", avatar: bucky },
  { id: 10, name: "Peter Parker", age: 19, city: "Queens", avatar: peter },
  {
    id: 11,
    name: "Stephen Strange",
    age: 44,
    city: "New York",
    avatar: strange,
  },
  { id: 12, name: "T'Challa", age: 34, city: "Wakanda", avatar: tchalla },
  { id: 13, name: "Carol Danvers", age: 42, city: "Boston", avatar: carol },
  { id: 14, name: "Scott Lang", age: 45, city: "San Francisco", avatar: scott },
  { id: 15, name: "Peter Quill", age: 38, city: "Missouri", avatar: quill },
  { id: 16, name: "Gamora", age: 33, city: "Zen-Whoberi", avatar: gamora },
  { id: 17, name: "Nick Fury", age: 68, city: "Washington", avatar: nick },
  { id: 18, name: "Vision", age: 8, city: "New York", avatar: vision },
  { id: 19, name: "Loki Laufeyson", age: 1054, city: "Asgard", avatar: loki },
  { id: 20, name: "Pepper Potts", age: 45, city: "New York", avatar: pepper },
];

function App() {
  return (
    <>
      <ViewUsers users={users} />
    </>
  );
}

export default App;
