import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native'
import React from 'react'

const { width } = Dimensions.get('window')

const AttendanceScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* TOP TABS */}
      <View style={styles.topTabs}>
        <TouchableOpacity
          style={styles.inactiveTab}
          onPress={() => navigation.navigate('Homework')}
          activeOpacity={0.8}
        >
          {/* <Text style={styles.tabEmoji}>📄</Text> */}
          <Text style={styles.inactiveTabText}>Homework</Text>
        </TouchableOpacity>

        <View style={styles.activeTab}>
          {/* <Text style={styles.tabEmoji}>📅</Text> */}
          <Text style={styles.activeTabText}>Attendance</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* SUMMARY CARDS */}
        <View style={styles.cardsRow}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Attendance</Text>
            <Text style={styles.cardBigText}>75%</Text>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Present</Text>
            <Text style={styles.cardBigText}>3</Text>
            <Text style={styles.cardSubText}>of 5 days</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Absent</Text>
            <Text style={[styles.cardBigText, { color: '#EF4444' }]}>1</Text>
            <Text style={styles.cardSubText}>this month</Text>
          </View>
        </View>

        {/* ATTENDANCE LOG */}
        <Text style={styles.sectionTitle}>Attendance Log</Text>

        <View style={styles.logCard}>
          <LogItem emoji="✅" date="Feb 2" day="Mon" status="Present" color="#10B981" bg="#E7F9F1" />
          <LogItem emoji="🏖️" date="Feb 1" day="Sun" status="Holiday" color="#6B7280" bg="#F3F4F6" />
          <LogItem emoji="🏖️" date="Jan 31" day="Sat" status="Holiday" color="#6B7280" bg="#F3F4F6" />
          <LogItem emoji="✅" date="Jan 30" day="Fri" status="Present" color="#10B981" bg="#E7F9F1" />
          <LogItem emoji="✅" date="Jan 29" day="Thu" status="Present" color="#10B981" bg="#E7F9F1" />
          <LogItem emoji="❌" date="Jan 28" day="Wed" status="Absent" color="#EF4444" bg="#FEE2E2" />
        </View>
      </ScrollView>
    </View>
  )
}

const LogItem = ({ emoji, date, day, status, color, bg }) => {
  return (
    <View style={styles.logItem}>
      <View style={styles.logLeft}>
        <Text style={styles.logEmoji}>{emoji}</Text>
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.logDate}>{date}</Text>
          <Text style={styles.logDay}>{day}</Text>
        </View>
      </View>

      <View style={[styles.statusBadge, { backgroundColor: bg }]}>
        <Text style={[styles.statusText, { color }]}>{status}</Text>
      </View>
    </View>
  )
}

export default AttendanceScreen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  /* TOP TABS */
  topTabs: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },

  activeTab: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },

  inactiveTab: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },

//   tabEmoji: {
//     fontSize: 16,
//     marginRight: 6,
//   },

  activeTabText: {
    color: '#0EA5E9',
    fontWeight: '600',
  },

  inactiveTabText: {
    color: '#6B7280',
    fontWeight: '500',
  },

  /* CARDS */
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  card: {
    width: width / 3.4,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    elevation: 2,
  },

  cardTitle: {
    color: '#6B7280',
    fontSize: 12,
  },

  cardBigText: {
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 6,
    color: '#10B981',
  },

  cardSubText: {
    fontSize: 11,
    color: '#6B7280',
  },

  progressBar: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 6,
    marginTop: 6,
  },

  progressFill: {
    width: '75%',
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 6,
  },

  /* LOG */
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginVertical: 20,
  },

  logCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
  },

  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#E5E7EB',
  },

  logLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logEmoji: {
    fontSize: 20,
  },

  logDate: {
    fontSize: 15,
    fontWeight: '600',
  },

  logDay: {
    fontSize: 12,
    color: '#6B7280',
  },

  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
})
