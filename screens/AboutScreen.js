import {View, Text, StyleSheet,Button} from 'react-native';

export default function AboutScreen({navigation, route}){
    const {name} = route.params;
    return(
        <View style={styles.container}>
            <Text style={styles.text}>About {name}</Text>
            <Button title="Go to Home Screen" onPress={()=>navigation.navigate("Home",{result:"Data from About"})}/>
            <Button title="Update name" onPress={()=>navigation.setParams({name:"Codevoultion"})}/>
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