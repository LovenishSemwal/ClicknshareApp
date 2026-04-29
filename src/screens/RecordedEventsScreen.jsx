import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    Image,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from '../navigation/MainLayout';

const { width } = Dimensions.get('window');

const BOTTOM_TAB_HEIGHT = 88; // safe height for bottom navbar


const RECORDED_EVENTS = [
    {
        id: 1,
        title: 'Annual Sports Day',
        duration: '2h 14m',
        premium: false,
        thumbnail: 'https://picsum.photos/500/300?1',
    },
    {
        id: 2,
        title: 'Cultural Fest 2025',
        duration: '1h 42m',
        premium: true,
        thumbnail: 'https://picsum.photos/500/300?2',
    },
    {
        id: 3,
        title: 'Graduation Ceremony',
        duration: '2h 55m',
        premium: true,
        thumbnail: 'https://picsum.photos/500/300?3',
    },
];

const RecordedEventsScreen = () => {
    return (
        <MainLayout>
            <LinearGradient
                colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
                style={{ flex: 1 }}
            >
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[
                        styles.container,
                        { paddingBottom: BOTTOM_TAB_HEIGHT },
                    ]}

                >

                    {/* ================= HEADER ================= */}
                    <LinearGradient
                        colors={['#FFE5CC', '#FFB366', '#FF8C1A']}
                        style={styles.headerCard}
                    >
                        <Text style={styles.headerTitle}>
                            Recorded Events
                        </Text>

                        <View style={styles.headerDivider} />

                        <Text style={styles.headerSubtitle}>
                            Relive your past moments anytime
                        </Text>
                    </LinearGradient>


                    {/* ================= EVENTS LIST ================= */}
                    {RECORDED_EVENTS.map(event => (
                        <TouchableOpacity
                            key={event.id}
                            activeOpacity={0.9}
                            style={styles.card}
                        >
                            {/* Thumbnail */}
                            <Image
                                source={{ uri: event.thumbnail }}
                                style={styles.thumbnail}
                            />

                            {/* Overlay */}
                            <View style={styles.overlay} />

                            {/* Duration */}
                            <View style={styles.durationBadge}>
                                <Text style={styles.durationText}>
                                    {event.duration}
                                </Text>
                            </View>

                            {/* Lock Badge */}
                            {event.premium && (
                                <View style={styles.lockBadge}>
                                    <Text style={styles.lockText}>🔒 Premium</Text>
                                </View>
                            )}

                            {/* Content */}
                            <View style={styles.cardContent}>
                                <Text style={styles.eventTitle}>
                                    {event.title}
                                </Text>

                                <View style={styles.watchRow}>
                                    <View style={styles.watchButton}>
                                        <Text style={styles.watchText}>
                                            {event.premium ? 'Unlock to Watch' : 'Watch Now'}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}

                </ScrollView>
            </LinearGradient>
        </MainLayout>
    );
};

export default RecordedEventsScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
    container: {
        padding: 16,
        paddingBottom: 40,
    },

    /* HEADER */
    headerCard: {
        borderRadius: 26,
        paddingVertical: 26,
        paddingHorizontal: 22,
        marginBottom: 28,
        elevation: 6,
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: '#5A2500',
        letterSpacing: 0.6,
    },

    headerDivider: {
        width: 48,
        height: 4,
        backgroundColor: '#FF6A00',
        borderRadius: 4,
        marginVertical: 10,
    },

    headerSubtitle: {
        fontSize: 14,
        color: '#6A3200',
        fontWeight: '600',
    },


    /* CARD */
    card: {
        height: 210,
        borderRadius: 26,
        marginBottom: 22,
        overflow: 'hidden',
        backgroundColor: '#EEE',
        elevation: 7,
    },

    thumbnail: {
        ...StyleSheet.absoluteFillObject,
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.35)',
    },

    /* BADGES */
    durationBadge: {
        position: 'absolute',
        top: 14,
        right: 14,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 10,
    },

    durationText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '700',
    },

    lockBadge: {
        position: 'absolute',
        top: 14,
        left: 14,
        backgroundColor: '#E53935',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 10,
    },

    lockText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: '800',
    },

    /* CONTENT */
    cardContent: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 18,
    },

    eventTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#FFF',
        marginBottom: 12,
    },

    watchRow: {
        flexDirection: 'row',
    },

    watchButton: {
        backgroundColor: '#FF6A00',
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 16,
    },

    watchText: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: '700',
    },
});
