import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// export default function HomeScreen() {
//   return(
//     <SafeAreaView style={{ flex: 1 }}>
//       <View style={styles.container}>
//     <View style={{width: "60%"}}>
//       <Text style={styles.Q1}>
//         What time would you like to meditate?
//       </Text>
//     </View>
//      <View style={{width: "80%"}}>
//       <Text style={styles.P1}>
//         Any time you can choose but we recommend first thing in the morning.
//       </Text>
//     </View>

//     <View style={styles.timerSection}>
//       <Text>11 30 AM</Text>
//     </View>



//     <View style={{width: "60%"}}>
//       <Text style={styles.Q1}>
//         Which day would you like to meditate?
//       </Text>
//     </View>
//     <View style={{width: "80%"}}>
//       <Text style={styles.P1}>
//         Everyday is best, but we recommend picking at least five.
//       </Text>
//     </View>
//     <View>
//       <Pressable></Pressable>
//     </View>
//     </View>
//     </SafeAreaView>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     // alignItems: "center",
    
//   },
//   timerSection: {
//     backgroundColor: "#F5F4F9",
//     height: "40%",
//     justifyContent: "center",
//     alignItems: "center"
//   },
//   Q1: {
//     paddingLeft: "50px",
//     fontSize: 20,
//     fontWeight: 600,
//   },
//   P1: {
//     paddingLeft: "50px",
//     color: "#D0D0D0"
//   }
// });




export default function HomeScreen() {
   const days = ['SU', 'M', 'T', 'W', 'TH', 'F', 'S'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.timeHeading}>
          <Text style={styles.heading}>
            What time would you like to meditate?
          </Text>

          <Text style={styles.description}>
            Any time you can choose but we recommend
            first thing in the morning.
          </Text>
        </View>


        <View style={styles.timerSection}>

          <View style={styles.timeRow}>
            <Text style={styles.fadedTime}>9</Text>
            <Text style={styles.fadedTime}>28</Text>
            <Text style={styles.fadedTime}>AM</Text>
          </View>

          <View style={styles.timeRow}>
            <Text style={styles.normalTime}>10</Text>
            <Text style={styles.normalTime}>29</Text>
            <Text style={styles.normalTime}>AM</Text>
          </View>

          <View style={styles.selectedTimeRow}>
            <Text style={styles.selectedTime}>11</Text>
            <Text style={styles.selectedTime}>30</Text>
            <Text style={styles.selectedTime}>AM</Text>
          </View>

          <View style={styles.timeRow}>
            <Text style={styles.normalTime}>12</Text>
            <Text style={styles.normalTime}>31</Text>
            <Text style={styles.normalTime}>PM</Text>
          </View>

          <View style={styles.timeRow}>
            <Text style={styles.fadedTime}>1</Text>
            <Text style={styles.fadedTime}>32</Text>
            <Text style={styles.fadedTime}>PM</Text>
          </View>
        </View>

        <View style={styles.daysHeading}>
          <Text style={styles.heading}>
            Which day would you like to meditate?
          </Text>

          <Text style={styles.description}>
            Everyday is best, but we recommend picking
            at least five.
          </Text>
        </View>
        {/* <View>
          <View></View>
          <View></View>
          <View></View>
          <View></View>
          <View></View>
          <View></View>
          <View></View>
          <View></View>
        </View> */}

        <View style={styles.daysContainer}>

          {days.map((day) => {
            

            return (
              <Pressable
                key={day}
                style={[styles.dayButton]}
              >
                <Text
                  style={[styles.dayText]}
                >
                  {day}
                </Text>
              </Pressable>
            );
          })}

        </View>

        <View style={styles.bottomSection}>

          <Pressable
            style={styles.saveButton}
          >
            <Text style={styles.saveText}>SAVE</Text>
          </Pressable>

          <Pressable>
            <Text style={styles.noThanks}>NO THANKS</Text>
          </Pressable>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 45,
    paddingBottom: 20,
  },

  // HEADINGS

  timeHeading: {
    marginBottom: 18,
  },

  heading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#303039',
    width: '85%',
    lineHeight: 22,
  },

  description: {
    fontSize: 12,
    color: '#B9B9C0',
    marginTop: 8,
    lineHeight: 18,
    width: '95%',
  },

  // TIME PICKER

  timerSection: {
    backgroundColor: '#F5F4F9',
    height: 116,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },

  timeRow: {
    flexDirection: 'row',
    width: '70%',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 21,
  },

  selectedTimeRow: {
    flexDirection: 'row',
    width: '70%',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 25,
  },

  fadedTime: {
    color: '#E1E0E7',
    fontSize: 12,
  },

  normalTime: {
    color: '#9999A3',
    fontSize: 13,
  },

  selectedTime: {
    color: '#393943',
    fontSize: 15,
    fontWeight: '700',
  },

  // DAYS SECTION

  daysHeading: {
    marginBottom: 20,
  },
   daysContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  dayButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    // borderColor: '#D5D5DA',
    backgroundColor: "#464553",
    justifyContent: 'center',
    alignItems: 'center',
  },

  dayText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  // BOTTOM BUTTONS

  bottomSection: {
    marginTop: 'auto',
    alignItems: 'center',
    gap: 15,
  },

  saveButton: {
    backgroundColor: '#8589EC',
    width: '100%',
    height: 44,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  saveText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },

  noThanks: {
    color: '#303039',
    fontSize: 10,
    fontWeight: '500',
    paddingVertical: 5,
  },

});
