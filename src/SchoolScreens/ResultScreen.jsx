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

const ResultScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ================= TOP CARDS ================= */}
      <View style={styles.cardRow}>
        <LinearGradient colors={['#22b8b8', '#1aa3a3']} style={styles.infoCard}>
          <Text style={styles.cardTitle}>Current GPA</Text>
          <Text style={styles.cardValue}>3.8</Text>
          <Text style={styles.cardSub}>Out of 4.0</Text>
          <Text style={styles.cardEmoji}>🏆</Text>
        </LinearGradient>

        <LinearGradient colors={['#ff9f1c', '#ff7a18']} style={styles.infoCard}>
          <Text style={styles.cardTitle}>Class Rank</Text>
          <Text style={styles.cardValue}>#5</Text>
          <Text style={styles.cardSub}>of 120</Text>
          <Text style={styles.cardEmoji}>🎯</Text>
        </LinearGradient>
      </View>

      <View style={styles.cardRow}>
        <LinearGradient colors={['#2ecc71', '#27ae60']} style={styles.infoCard}>
          <Text style={styles.cardTitle}>Latest Score</Text>
          <Text style={styles.cardValue}>88%</Text>
          <Text style={styles.cardSub}>Mid-Term</Text>
          <Text style={styles.cardEmoji}>📈</Text>
        </LinearGradient>

        <View style={[styles.infoCard, styles.whiteCard]}>
          <Text style={[styles.cardTitle, { color: '#555' }]}>Reports</Text>
          <Text style={[styles.cardValue, { color: '#000' }]}>3</Text>
          <Text style={[styles.cardSub, { color: '#777' }]}>Available</Text>
          <Text style={styles.cardEmoji}>📄</Text>
        </View>
      </View>

      {/* ================= TABS ================= */}
      <View style={styles.tabRow}>
        <TouchableOpacity style={styles.activeTab}>
          <Text style={styles.activeTabText}>📊 Results</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.inactiveTab}
          onPress={() => navigation.navigate('ReportCard')}
        >
          <Text style={styles.inactiveTabText}>📘 Report Cards</Text>
        </TouchableOpacity>
      </View>

      {/* ================= MID TERM ================= */}
      <LinearGradient colors={['#22b8b8', '#1aa3a3']} style={styles.examHeader}>
        <Text style={styles.examTitle}>Mid-Term Examination</Text>
        <Text style={styles.examDate}>January 2026</Text>
        <Text style={styles.examScore}>88%</Text>
        <Text style={styles.examRank}>Rank #5 of 120</Text>
      </LinearGradient>

      {renderSubject('Mathematics', 92, 'A+')}
      {renderSubject('Physics', 88, 'A')}
      {renderSubject('Chemistry', 85, 'A')}
      {renderSubject('English', 90, 'A+')}
      {renderSubject('Computer Science', 95, 'A+')}
      {renderSubject('History', 78, 'B+')}

      {/* ================= UNIT TEST ================= */}
      <LinearGradient colors={['#22b8b8', '#1aa3a3']} style={styles.examHeader}>
        <Text style={styles.examTitle}>Unit Test 3</Text>
        <Text style={styles.examDate}>December 2025</Text>
        <Text style={styles.examScore}>86%</Text>
        <Text style={styles.examRank}>Rank #8 of 120</Text>
      </LinearGradient>

      {renderSubject('Mathematics', 45, 'A+', 50)}
      {renderSubject('Physics', 42, 'A', 50)}
      {renderSubject('Chemistry', 40, 'A', 50)}
      {renderSubject('English', 44, 'A+', 50)}

      <View style={{ height: 40 }} />
    </ScrollView>
  )
}

/* ================= SUBJECT ROW ================= */
const renderSubject = (name, score, grade, total = 100) => {
  const percentage = (score / total) * 100

  return (
    <View style={styles.subjectRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.subjectName}>{name}</Text>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${percentage}%` }]} />
        </View>
        <Text style={styles.scoreText}>
          {score}/{total}
        </Text>
      </View>
      <View style={styles.gradeBadge}>
        <Text style={styles.gradeText}>{grade}</Text>
      </View>
    </View>
  )
}

export default ResultScreen

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    paddingHorizontal: 16,
  },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  infoCard: {
    width: width / 2 - 24,
    borderRadius: 16,
    padding: 16,
  },

  whiteCard: {
    backgroundColor: '#fff',
    elevation: 3,
  },

  cardTitle: {
    color: '#fff',
    fontSize: 13,
    opacity: 0.9,
  },

  cardValue: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
    marginVertical: 6,
  },

  cardSub: {
    color: '#fff',
    fontSize: 12,
  },

  cardEmoji: {
    position: 'absolute',
    right: 12,
    top: 12,
    fontSize: 22,
  },

  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#eaeaea',
    borderRadius: 14,
    marginTop: 24,
    padding: 4,
  },

  activeTab: {
    flex: 1,
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },

  inactiveTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },

  activeTabText: {
    fontWeight: '600',
  },

  inactiveTabText: {
    color: '#666',
  },

  examHeader: {
    borderRadius: 18,
    padding: 20,
    marginTop: 24,
  },

  examTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  examDate: {
    color: '#e0f2f1',
    marginTop: 4,
  },

  examScore: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 12,
  },

  examRank: {
    color: '#e0f2f1',
    marginTop: 4,
  },

  subjectRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginTop: 12,
    elevation: 2,
  },

  subjectName: {
    fontWeight: '600',
    fontSize: 15,
  },

  progressBg: {
    height: 6,
    backgroundColor: '#eee',
    borderRadius: 6,
    marginTop: 8,
  },

  progressFill: {
    height: 6,
    backgroundColor: '#22b8b8',
    borderRadius: 6,
  },

  scoreText: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },

  gradeBadge: {
    backgroundColor: '#e8f8f5',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'center',
    marginLeft: 12,
  },

  gradeText: {
    color: '#16a085',
    fontWeight: '700',
  },
})
