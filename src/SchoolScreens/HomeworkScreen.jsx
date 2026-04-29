import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const HomeworkScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Top Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity style={styles.activeTab}>
          <Text style={styles.activeTabText}>Homework</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.inactiveTab}
          onPress={() => navigation.navigate('Attendance')}
        >
          <Text style={styles.inactiveTabText}>Attendance</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Assignments</Text>
          <Text style={styles.headerSubtitle}>2 pending assignments</Text>
        </View>

        {/* Pending - Mathematics */}
        <View style={styles.card}>
          <View style={styles.tagRow}>
            <View style={[styles.subjectTag, { backgroundColor: '#E0F2FE' }]}>
              <Text style={[styles.subjectText, { color: '#0284C7' }]}>
                Mathematics
              </Text>
            </View>
            <View style={styles.pendingTag}>
              <Text style={styles.pendingText}>Pending</Text>
            </View>
          </View>

          <Text style={styles.title}>Chapter 5: Quadratic Equations</Text>
          <Text style={styles.description}>
            Complete exercises 5.1 to 5.4 from textbook
          </Text>

          <View style={styles.bottomRow}>
            <Text style={styles.dueText}>Due: Feb 3, 2026</Text>
            <TouchableOpacity
              style={styles.viewBtn}
              onPress={() => console.log('View Math Homework')}
            >
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Pending - Physics */}
        <View style={styles.card}>
          <View style={styles.tagRow}>
            <View style={[styles.subjectTag, { backgroundColor: '#ECFEFF' }]}>
              <Text style={[styles.subjectText, { color: '#0891B2' }]}>
                Physics
              </Text>
            </View>
            <View style={styles.pendingTag}>
              <Text style={styles.pendingText}>Pending</Text>
            </View>
          </View>

          <Text style={styles.title}>Lab Report: Motion Analysis</Text>
          <Text style={styles.description}>
            Write a detailed lab report on the motion analysis experiment
          </Text>

          <View style={styles.bottomRow}>
            <Text style={styles.dueText}>Due: Feb 5, 2026</Text>
            <TouchableOpacity
              style={styles.viewBtn}
              onPress={() => console.log('View Physics Homework')}
            >
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Submitted - English */}
        <View style={styles.card}>
          <View style={styles.tagRow}>
            <View style={[styles.subjectTag, { backgroundColor: '#F0FDF4' }]}>
              <Text style={[styles.subjectText, { color: '#16A34A' }]}>
                English
              </Text>
            </View>
            <View style={styles.submittedTag}>
              <Text style={styles.submittedText}>Submitted</Text>
            </View>
          </View>

          <Text style={styles.title}>Essay: Climate Change</Text>
          <Text style={styles.description}>
            500-word essay on climate change effects
          </Text>

          <View style={styles.bottomRow}>
            <Text style={styles.dueText}>Due: Feb 7, 2026</Text>
            <TouchableOpacity
              style={styles.viewBtn}
              onPress={() => console.log('View English Homework')}
            >
              <Text style={styles.viewText}>View</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Graded - History */}
        <View style={styles.card}>
          <View style={styles.tagRow}>
            <View style={[styles.subjectTag, { backgroundColor: '#EEF2FF' }]}>
              <Text style={[styles.subjectText, { color: '#4F46E5' }]}>
                History
              </Text>
            </View>
            <View style={styles.gradedTag}>
              <Text style={styles.gradedText}>Graded: A</Text>
            </View>
          </View>

          <Text style={styles.title}>Chapter Summary: World War II</Text>
          <Text style={styles.description}>
            Summarize the key events of World War II
          </Text>

          <View style={styles.bottomRow}>
            <Text style={styles.dueText}>Due: Jan 30, 2026</Text>
            <TouchableOpacity
              style={styles.viewBtn}
              onPress={() => console.log('History Feedback')}
            >
              <Text style={styles.viewText}>Feedback</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Graded - Chemistry */}
        <View style={styles.card}>
          <View style={styles.tagRow}>
            <View style={[styles.subjectTag, { backgroundColor: '#FFF7ED' }]}>
              <Text style={[styles.subjectText, { color: '#EA580C' }]}>
                Chemistry
              </Text>
            </View>
            <View style={styles.gradedTag}>
              <Text style={styles.gradedText}>Graded: B+</Text>
            </View>
          </View>

          <Text style={styles.title}>Periodic Table Quiz Prep</Text>
          <Text style={styles.description}>
            Prepare for the periodic table quiz
          </Text>

          <View style={styles.bottomRow}>
            <Text style={styles.dueText}>Due: Jan 28, 2026</Text>
            <TouchableOpacity
              style={styles.viewBtn}
              onPress={() => console.log('Chemistry Feedback')}
            >
              <Text style={styles.viewText}>Feedback</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeworkScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    padding: 4,
    marginTop: 16,
  },

  activeTab: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  inactiveTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },

  activeTabText: {
    fontWeight: '600',
    color: '#0F172A',
  },

  inactiveTabText: {
    color: '#64748B',
    fontWeight: '500',
  },

  scrollContent: {
    paddingBottom: 24,
  },

  header: {
    marginVertical: 20,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },

  headerSubtitle: {
    marginTop: 4,
    color: '#64748B',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },

  tagRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  subjectTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  subjectText: {
    fontSize: 12,
    fontWeight: '600',
  },

  pendingTag: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  pendingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D97706',
  },

  submittedTag: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  submittedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#16A34A',
  },

  gradedTag: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  gradedText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4338CA',
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },

  description: {
    color: '#475569',
    fontSize: 14,
    marginBottom: 12,
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dueText: {
    fontSize: 12,
    color: '#64748B',
  },

  viewBtn: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  viewText: {
    fontWeight: '600',
    color: '#0F172A',
  },
});
