import { View, Text, Button } from 'react-native'
import React , { useEffect, useState } from 'react'
import { Usuario } from '../Modelos/Usuario';

export default function UsuarioComponent() {
    
  const [usuario, setUsuario]=useState<Usuario[]>([]);
  const [n_altura, setAltura]=useState(1.70);
  const [n_peso, setPeso]=useState(75);
  const [n_imc, setImc]=useState(0);
  const [clasificacion, setClasificacion]=useState('');
  
    useEffect(()=>{
    let user: Usuario={
        peso:n_peso,
        altura:n_altura,
        imc: n_imc
    }
     setUsuario(item=>[...item,user]);
    console.log(usuario)
  },[]);

  


    function SumarKg(){
        setPeso(n_peso + 1)
        CalcularImc()
        Clasficar()
  }
    function RestarKg(){
        setPeso(n_peso - 1)
        CalcularImc()
        Clasficar()
  }

    function SumarAltura(){
        setAltura(n_altura + 0.1)
        CalcularImc()
        Clasficar()
  }
    function RestarAltura(){
        setAltura(n_altura - 0.1)
        CalcularImc()
        Clasficar()
  }

    function CalcularImc(){
        setImc(n_peso / (n_altura*n_altura))
       
  }
  function Clasficar(){
        if (n_imc < 18.5)
            setClasificacion('Bajo Peso: ' + n_imc)
        else if(n_imc >= 18.5 && n_imc <= 24.9)
            setClasificacion('Peso Normal: '+ n_imc)
        else if(n_imc >= 25 && n_imc <= 29.9)
            setClasificacion('Sobrepeso: '+ n_imc)
        else if (n_imc >= 30 )
            setClasificacion('Obesidad: '+ n_imc)

  }
  return (
     <View>
      <Text>Componente para modificar datos del usuario</Text>
      <Text>Peso: {n_peso}</Text>
      <Text>Altura: {n_altura}</Text>
      <Text>IMC: {n_imc}</Text>
      <Text>Clasificacion: {clasificacion}</Text>
      <Text></Text>

      <Button title='Sumar 1Kg' onPress={SumarKg}></Button>
      <Button title='Restar 1Kg' onPress={RestarKg}></Button>
      <Button title='Sumar 1CM' onPress={SumarAltura}></Button>
      <Button title='Restar 1CM' onPress={RestarAltura}></Button>

        {/*<ListaAlumnos listaEstudiante={listaEstudiante}></ListaAlumnos>*/}

      { 
      
      /*<FlatListComponent listaEstudiante={listaEstudiante}></FlatListComponent>*/}

    </View>
  )
}
