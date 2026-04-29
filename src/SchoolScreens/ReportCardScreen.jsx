import React from 'react'
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

const { width } = Dimensions.get('window')

const ReportCardScreen = ({ navigation }) => {
  const onDownload = (title) => {
    
    Alert.alert('Download', `${title} download started`)
  }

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
        <TouchableOpacity
          style={styles.inactiveTab}
          onPress={() => navigation.navigate('Result')}
        >
          <Text style={styles.inactiveTabText}>📊 Results</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.activeTab}>
          <Text style={styles.activeTabText}>📘 Report Cards</Text>
        </TouchableOpacity>
      </View>

      {/* ================= REPORT CARDS ================= */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Report Cards</Text>

        {renderReportCard(
          'Term 1 Report Card',
          '2025–26 • November 2025',
          () => onDownload('Term 1 Report Card'),
        )}

        {renderReportCard(
          'Annual Report Card',
          '2024–25 • May 2025',
          () => onDownload('Annual Report Card'),
        )}

        {renderReportCard(
          'Term 2 Report Card',
          '2024–25 • February 2025',
          () => onDownload('Term 2 Report Card'),
        )}
      </View>

      {/* ================= ACADEMIC SUMMARY ================= */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Academic Summary</Text>

        <View style={styles.summaryRow}>
          {summaryCard('Overall GPA', '3.8', 'Out of 4.0')}
          {summaryCard('Best Subject', 'Computer Sci', 'A+ Average', '#16a085')}
        </View>

        <View style={styles.summaryRow}>
          {summaryCard('Needs Work', 'History', 'B+ Average', '#e67e22')}
          {summaryCard('Exams', '12', 'This year')}
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  )
}

/* ================= HELPERS ================= */

const renderReportCard = (title, subtitle, onPress) => (
  <View style={styles.reportCard}>
    <View style={styles.reportLeft}>
      <View style={styles.iconCircle}>
        <Text style={{ fontSize: 18 }}>📄</Text>
      </View>
      <View>
        <Text style={styles.reportTitle}>{title}</Text>
        <Text style={styles.reportSub}>{subtitle}</Text>
        <View style={styles.availableBadge}>
          <Text style={styles.availableText}>Available</Text>
        </View>
      </View>
    </View>

    <TouchableOpacity style={styles.downloadBtn} onPress={onPress}>
      <Text style={styles.downloadText}>⬇ Download</Text>
    </TouchableOpacity>
  </View>
)

const summaryCard = (title, value, sub, color = '#22b8b8') => (
  <View style={styles.summaryCard}>
    <Text style={styles.summaryTitle}>{title}</Text>
    <Text style={[styles.summaryValue, { color }]}>{value}</Text>
    <Text style={styles.summarySub}>{sub}</Text>
  </View>
)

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

  section: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginTop: 24,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },

  reportCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#e6eef5',
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
  },

  reportLeft: {
    flexDirection: 'row',
    flex: 1,
  },

  iconCircle: {
    backgroundColor: '#e8f8f5',
    borderRadius: 30,
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  reportTitle: {
    fontWeight: '600',
  },

  reportSub: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },

  availableBadge: {
    backgroundColor: '#e8f8f5',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 12,
    marginTop: 6,
    alignSelf: 'flex-start',
  },

  availableText: {
    color: '#16a085',
    fontSize: 12,
  },

  downloadBtn: {
    backgroundColor: '#22b8b8',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignSelf: 'center',
  },

  downloadText: {
    color: '#fff',
    fontWeight: '600',
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  summaryCard: {
    width: width / 2 - 32,
    borderWidth: 1,
    borderColor: '#e6eef5',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },

  summaryTitle: {
    fontSize: 12,
    color: '#777',
  },

  summaryValue: {
    fontSize: 22,
    fontWeight: '700',
    marginVertical: 6,
  },

  summarySub: {
    fontSize: 12,
    color: '#777',
  },
})

export default ReportCardScreen
