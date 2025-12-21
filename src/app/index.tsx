import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// ! Básico

export default function Index(){
	return(
		<View style={styles.containerDefault}>
			<Text>Teste</Text>
		</View>
	)
}

// Para testes

const styles = StyleSheet.create({
	containerDefault: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
	},
})