import { StyleSheet, Text, View } from 'react-native'
import React from 'react'


import AppText from '../components/Text/Apptext'
import Wrapper from '../components/Wrapper/Wrapper'
import Large3dCustomButton from '../components/Buttons/Large3dCustomButton'


const AddExpenseScreeen = () => {
  return (
    <Wrapper >
    {/* Title Portion */}
      <View style={styles.containerTitle}>
        <AppText style={{fontSize: 40, fontWeight:'bold',}}>Accounts Manager</AppText>
      </View>
    {/* First Row */}
    {
      <View style={{flex:1,flexDirection:'row'}}>
        <View style={[styles.containerRow1,{paddingLeft:20}]}>
          <Large3dCustomButton title='Add Expense' width={150} height={150}/>
        </View>
        <View style={[styles.containerRow1]}>
          <Large3dCustomButton title='Add Expense' width={150} height={150}/>
        </View>
      </View>
    }
    {/* Second Row */}
    {
      <View style={{flex:1,flexDirection:'row'}}>
        <View style={[styles.containerRow2,{paddingLeft:20}]}>
          <Large3dCustomButton title='Add Expense' width={150} height={150}/>
        </View>
        <View style={[styles.containerRow2]}>
          <Large3dCustomButton title='Add Expense' width={150} height={150}/>
        </View>
      </View>
    }
    </Wrapper>
  )
}

export default AddExpenseScreeen

const styles = StyleSheet.create({
  containerRow1:{
    flex:1,
    justifyContent: 'flex-end',
    paddingLeft:10,
    paddingBottom: 30,
  },
  containerRow2:{
    flex:1,
    justifyContent: 'flex-start',
  },
  containerTitle:{
    flex:1,
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    maxHeight:150,
    marginBottom:-100,
  }
})