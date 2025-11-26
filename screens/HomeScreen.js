import {View, Text, StyleSheet,Button} from 'react-native';
import { useNavigation } from '@react-navigation/native';
export default function HomeScreen({route}){
    const navigation = useNavigation();
    return(
        <View style={styles.container}>
            <Text style={styles.text}>Home Screen</Text>
            <Text style={styles.text}>{route.params?.result}</Text>
            <Button title="Go to About Screen" onPress={()=>navigation.navigate("About", {name:"Jahnavi"})}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },

    text:{
        fontWeight:'bold',
        fontSize:24,
        marginTop:24
    }
})