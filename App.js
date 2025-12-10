import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { bancoExterno } from "./firebaseConnection";
import { useEffect, useState } from "react";
import {
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  setDoc,
  addDoc,
  collection,
} from "firebase/firestore";

//  função deve colocar na area de logica antes do return
// essas funçoes criadas é pra mostrar as informaçoes 
export default function App() {
  const [nome, setNome] = useState("Carregando...");
  const [nome2, setNome2] = useState("");
  const [nome3, setNome3] = useState("");

  useEffect(() => {

    // pegar os dados q eu ja coloquei no frirebase

    async function pegarDados() {
      const referencia = doc(bancoExterno, "aparelhos", "1");

      getDoc(referencia)
        .then((snap) => {
          setNome(snap.data()?.TV);
        })
        .catch((erro) => {
          console.log(erro);
        });

      onSnapshot(doc(bancoExterno, "aparelhos", "1"), (snap) => {
        setNome2(snap.data()?.Geladeira);
      });
    }

    // identificar o nome q foi colocado na coluna
    pegarDados();
    const referencia2 = collection(bancoExterno, "aparelhos");
    getDocs(referencia2)
      .then((snap) => {
        let lista = [];
        snap.forEach((doc) => {
          lista.push({
            id: doc.id,
            tv: doc.data()?.TV,
            geladeira: doc.data()?.Geladeira,
            fogao: doc.data()?.Fogão,
          });
        });
        let info = lista[3].tv;
        setNome3(info);
      })
      .catch((erro) => {
        console.log(erro);
      });
  }, []);

  // tenho q dar o nome da tabela e da coluna - adcionar no banco
  async function addBancoExterno() {
    await setDoc(doc(bancoExterno, "aparelhos", "3"), {
      TV: "Sony",
      Geladeira: "Continental",
      Fogão: "Consul",
    });
  }
//  ele vai criar o nome da coluna - adicionar no banco
  async function addBancoExterno2() {
    await addDoc(collection(bancoExterno, "aparelhos"), {
      TV: "AOC",
      Geladeira: "Dako",
      Fogão: "Dako",
    });
  }

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 25 }}>GetDoc: {nome}</Text>
      <Text style={{ fontSize: 25 }}>OnSnapshot: {nome2}</Text>
      <Text style={{ fontSize: 25 }}>GetDocs: {nome3} </Text>{" "}
      {/* <Text style={{fontSize:25}}>Informação:</Text> */}
      <StatusBar style="auto" />
      {/* quando ver touchableOpacity colocar embaixo do status bar */}
      <TouchableOpacity
        onPress={addBancoExterno}
        style={{ backgroundColor: "#F50" }}
      >
        <Text style={{ fontSize: 20, paddingHorizontal: 15 }}>Adicionar</Text>
      </TouchableOpacity>
      {/* outro botão */}
      <TouchableOpacity
        style={{ backgroundColor: "#AFF" }}
        onPress={addBancoExterno2}
      >
        <Text style={{ fontSize: 20, paddingHorizontal: 15 }}>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});

// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
// import { bancoExterno } from './firebaseConnection';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.js to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
