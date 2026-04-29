import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Modal,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function LiveEventScreen() {
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <View style={styles.root}>
      <StatusBar hidden={fullscreen} />

      {/* ================= VIDEO ================= */}
      <View style={styles.videoContainer}>
        <Image
          source={{ uri: 'https://picsum.photos/800/600' }}
          style={styles.video}
        />

        <LinearGradient
          colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.8)']}
          style={StyleSheet.absoluteFill}
        />

        {/* LIVE */}
        <View style={styles.liveBadge}>
          <Text style={styles.liveText}>LIVE</Text>
        </View>

        {/* VIEWERS */}
        <View style={styles.viewerCount}>
          <Text style={styles.viewerText}>👀 1.2K watching</Text>
        </View>

        {/* REACTIONS */}
        <View style={styles.reactionsContainer}>
          {['❤️', '🔥', '👏', '😂'].map((emoji, index) => (
            <TouchableOpacity key={index} style={styles.reactionBtn}>
              <Text style={styles.reactionEmoji}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FULLSCREEN BTN */}
        <TouchableOpacity
          style={styles.fullscreenBtn}
          onPress={() => setFullscreen(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.fullscreenIcon}>⤢</Text>
        </TouchableOpacity>
      </View>

      {/* ================= CHAT ================= */}
      <LinearGradient
        colors={['#FFF7F0', '#FFE8D1']}
        style={styles.chatContainer}
      >
        <Text style={styles.chatTitle}>Live Chat</Text>

        <ScrollView showsVerticalScrollIndicator={false}>
          {[1, 2, 3, 4].map((_, i) => (
            <View key={i} style={styles.chatBubble}>
              <Text style={styles.chatUser}>User {i + 1}</Text>
              <Text>This is amazing 🔥</Text>
            </View>
          ))}
        </ScrollView>
      </LinearGradient>

      {/* ================= INPUT ================= */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.bottomBar}>
          <TextInput
            placeholder="Say something..."
            placeholderTextColor="black"
            style={styles.input}
          />
          <TouchableOpacity style={styles.sendBtn}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* ================= FULLSCREEN MODAL ================= */}
      <Modal visible={fullscreen} animationType="fade">
        <StatusBar hidden />

        <View style={styles.fullscreenRoot}>
          <Image
            source={{ uri: 'https://picsum.photos/800/600' }}
            style={styles.fullscreenVideo}
          />

          {/* GRADIENT */}
          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.8)']}
            style={StyleSheet.absoluteFill}
          />

          {/* VIEWERS (FULLSCREEN) */}
          <View style={styles.fullscreenViewers}>
            <Text style={styles.viewerText}>👀 1.2K watching</Text>
          </View>

          {/* REACTIONS (FULLSCREEN) */}
          <View style={styles.fullscreenReactions}>
            {['❤️', '🔥', '👏', '😂'].map((emoji, index) => (
              <TouchableOpacity key={index} style={styles.reactionBtn}>
                <Text style={styles.reactionEmoji}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* EXIT */}
          <TouchableOpacity
            style={styles.exitBtn}
            onPress={() => setFullscreen(false)}
          >
            <Text style={styles.exitText}>✕</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  videoContainer: {
    height: height * 0.42,
    backgroundColor: '#000',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },

  video: {
    ...StyleSheet.absoluteFillObject,
  },

  liveBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#E53935',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  liveText: {
    color: '#FFF',
    fontWeight: '800',
  },

  viewerCount: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  viewerText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },

  reactionsContainer: {
    position: 'absolute',
    right: 14,
    bottom: 70,
  },

  reactionBtn: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  reactionEmoji: {
    fontSize: 22,
  },

  fullscreenBtn: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fullscreenIcon: {
    color: '#FFF',
    fontSize: 18,
  },

  chatContainer: {
    flex: 1,
    padding: 16,
  },

  chatTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#7A3A00',
    marginBottom: 12,
  },

  chatBubble: {
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },

  chatUser: {
    fontWeight: '700',
    color: '#FF6A00',
    marginBottom: 4,
  },

  bottomBar: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderColor: '#EEE',
  },

  input: {
    flex: 1,
    backgroundColor: '#F3F3F3',
    borderRadius: 20,
    paddingHorizontal: 16,
    marginRight: 10,
    color:"black"
  },

  sendBtn: {
    backgroundColor: '#FF6A00',
    borderRadius: 20,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },

  sendText: {
    color: '#FFF',
    fontWeight: '700',
  },

  /* FULLSCREEN */
  fullscreenRoot: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  fullscreenVideo: {
    width: height,
    height: width,
    transform: [{ rotate: '90deg' }],
  },

  fullscreenViewers: {
    position: 'absolute',
    top: 40,
    left: 30,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  fullscreenReactions: {
    position: 'absolute',
    right: 30,
    bottom: 80,
  },

  exitBtn: {
    position: 'absolute',
    top: 36,
    right: 30,
  },

  exitText: {
    color: '#FFF',
    fontSize: 26,
  },
});
