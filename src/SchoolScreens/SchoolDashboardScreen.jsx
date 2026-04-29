import React from 'react'
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'


const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 48) / 2

/* ================= HELPER COMPONENTS ================= */

const UpcomingItem = ({ title, subtitle, tag, warning }) => (
  <View style={styles.listItem}>
    <Text style={styles.emojiIcon}>
      {warning ? '⚠️' : '✅'}
    </Text>

    <View style={{ flex: 1, marginLeft: 12 }}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemSub}>{subtitle}</Text>
    </View>

    <View style={styles.tag}>
      <Text style={styles.tagText}>{tag}</Text>
    </View>
  </View>
)

const ResultItem = ({ subject, grade, percent }) => (
  <View style={styles.listItem}>
    <View style={{ flex: 1 }}>
      <Text style={styles.itemTitle}>{subject}</Text>
      <Text style={styles.itemSub}>Unit Test - Jan 2025</Text>
    </View>

    <View style={{ alignItems: 'flex-end' }}>
      <Text style={styles.grade}>{grade}</Text>
      <Text style={styles.percent}>{percent}</Text>
    </View>
  </View>
)

const QuickAction = ({ title, color, emoji, onPress }) => (
  <TouchableOpacity
    style={[styles.quickCard, { backgroundColor: color }]}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <Text style={styles.quickEmoji}>{emoji}</Text>
    <Text style={styles.quickText}>{title}</Text>
  </TouchableOpacity>
)

/* ================= MAIN SCREEN ================= */

const SchoolDashboardScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* ===== TOP STATS ===== */}
      <View style={styles.statsRow}>
        <LinearGradient
          colors={['#2BC0E4', '#1CA7EC']}
          style={styles.statCard}
        >
          <Text style={styles.statEmoji}>📅</Text>
          <Text style={styles.statTitle}>Attendance Rate</Text>
          <Text style={styles.statValue}>94%</Text>
          <Text style={styles.statSub}>This month</Text>
        </LinearGradient>


        <LinearGradient
          colors={['#FF9A44', '#FC6076']}
          style={styles.statCard}
        >
          <Text style={styles.statEmoji}>📚</Text>
          <Text style={styles.statTitle}>Pending Tasks</Text>
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statSub}>2 due tomorrow</Text>
        </LinearGradient>

      </View>

      <View style={styles.statsRow}>
        <LinearGradient
          colors={['#E0EAFC', '#CFDEF3']}
          style={styles.statCard}
        >
          <Text style={styles.statEmoji}>💳</Text>
          <Text style={[styles.statTitle, { color: '#1e293b' }]}>
            Outstanding Fees
          </Text>
          <Text style={[styles.statValue, { color: '#0f172a' }]}>₹1000</Text>
          <Text style={styles.lightSub}>Due Feb 15</Text>
        </LinearGradient>


        <LinearGradient
          colors={['#11998E', '#38EF7D']}
          style={styles.statCard}
        >
          <Text style={styles.statEmoji}>📄</Text>
          <Text style={styles.statTitle}>Current GPA</Text>
          <Text style={styles.statValue}>3.8</Text>
          <Text style={styles.statSub}>Top 10%</Text>
        </LinearGradient>

      </View>

      {/* ===== UPCOMING ===== */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming</Text>
          <Text>⏰</Text>
        </View>

        <UpcomingItem title="Math Assignment" subtitle="Tomorrow" tag="HW" warning />
        <UpcomingItem title="Science Project" subtitle="In 3 days" tag="HW" />
        <UpcomingItem title="Term Fee Payment" subtitle="Feb 15" tag="Pay" warning />

        <TouchableOpacity onPress={() => navigation.navigate('Homework')}>
          <Text style={styles.viewAll}>View All Tasks →</Text>
        </TouchableOpacity>
      </View>

      {/* ===== RESULTS ===== */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Results</Text>
          <Text>📑</Text>
        </View>

        <ResultItem subject="Mathematics" grade="A+" percent="95%" />
        <ResultItem subject="Physics" grade="A" percent="88%" />
        <ResultItem subject="English" grade="A-" percent="85%" />

        <TouchableOpacity onPress={() => navigation.navigate('AllResults')}>
          <Text style={styles.viewAll}>View All Results →</Text>
        </TouchableOpacity>
      </View>

      {/* ===== QUICK ACTIONS ===== */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.quickRow}>
          <QuickAction
            title="Homework"
            emoji="📚"
            color="#22b3b3"
            onPress={() => navigation.navigate('Homework')}
          />
          <QuickAction
            title="Pay Fees"
            emoji="💳"
            color="#fb923c"
            onPress={() => navigation.navigate('FeeStatus')}
          />
          <QuickAction
            title="Results"
             emoji="📊"
            color="#22c55e"
            onPress={() => navigation.navigate('Result')}
          />
        </View>
      </View>

    </ScrollView>
  )
}

export default SchoolDashboardScreen


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  statCard: {
    width: CARD_WIDTH,
    borderRadius: 16,
    padding: 14,
    elevation: 4,
  },

  attendance: { backgroundColor: '#22b3b3' },
  tasks: { backgroundColor: '#fb923c' },
  fees: { backgroundColor: '#ffffff' },
  gpa: { backgroundColor: '#22c55e' },

  statTitle: {
    color: '#fff',
    marginTop: 6,
    fontSize: 13,
  },

  statValue: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop: 6,
  },

  statSub: { color: '#e5f9f9', fontSize: 12 },
  lightSub: { color: '#64748b', fontSize: 12 },

  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
    elevation: 3,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },

  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#f1f5f9',
  },

  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
  },

  itemSub: {
    fontSize: 12,
    color: '#64748b',
  },

  tag: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  tagText: {
    fontSize: 12,
    color: '#0284c7',
  },

  viewAll: {
    textAlign: 'center',
    marginTop: 14,
    fontWeight: '600',
  },

  grade: {
    fontSize: 18,
    fontWeight: '700',
    color: '#22c55e',
  },

  percent: {
    fontSize: 12,
    color: '#64748b',
  },

  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  quickCard: {
    width: '30%',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 4,
  },

  quickText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  emojiIcon: {
    fontSize: 20,
  },

  statEmoji: {
    fontSize: 22,
  },

  quickEmoji: {
    fontSize: 24,
  },

})
