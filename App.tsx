import React, { useEffect, useRef, useState } from "react";
import { getGistMEApiStatus } from "./src/services/gistmeApi";
import {
  Animated, Pressable, SafeAreaView, ScrollView, StatusBar,
  StyleSheet, Text, TextInput, View
} from "react-native";

type Tab = "Communicate" | "Promote" | "Download" | "Account";

const COLORS = {
  bg: "#061A14", panel: "#0C281F", panel2: "#103629",
  green: "#21D69A", mint: "#8AF2CB", gold: "#D8B46A",
  white: "#F3FFF9", muted: "#9AB8AA", line: "#1D4939"
};

function Orb({ listening }: { listening: boolean }) {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: listening ? 1.12 : 1.055, duration: 1300, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1300, useNativeDriver: true })
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [listening, pulse]);

  return (
    <View style={styles.orbStage}>
      <Animated.View style={[styles.orbGlow, { transform: [{ scale: pulse }] }]}>
        <View style={styles.orbCore}>
          <View style={styles.orbHighlight} />
          <View style={styles.orbDot} />
        </View>
      </Animated.View>
    </View>
  );
}

function Communicate() {
  const [mode, setMode] = useState<"voice" | "chat">("voice");
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  return (
    <View style={styles.screen}>
      <View style={styles.topRow}>
        <View><Text style={styles.eyebrow}>YOUR AI COMPANION</Text><Text style={styles.heading}>Communicate</Text></View>
        <Pressable style={styles.modeButton} onPress={() => setMode(mode === "voice" ? "chat" : "voice")}>
          <Text style={styles.modeButtonText}>{mode === "voice" ? "Chat mode" : "Voice mode"}</Text>
        </Pressable>
      </View>
      {mode === "voice" ? (
        <View style={styles.voiceArea}>
          <Text style={styles.greeting}>Hello. I'm here with you.</Text>
          <Text style={styles.subtle}>Talk naturally. Ask, learn, plan or simply have a conversation.</Text>
          <Orb listening={listening} />
          <Text style={styles.status}>{listening ? "LISTENING UI PREVIEW" : "READY WHEN YOU ARE"}</Text>
          <Text style={styles.voiceNote}>Your voice experience will appear here.</Text>
          <Pressable style={[styles.micButton, listening && styles.micActive]} onPress={() => setListening(!listening)}>
            <Text style={styles.micIcon}>{listening ? "Ⅱ" : "●"}</Text>
            <Text style={styles.micText}>{listening ? "Pause" : "Start speaking"}</Text>
          </Pressable>
          <Text style={styles.disclaimer}>Microphone interaction is a visual preview; live speech is not connected yet.</Text>
        </View>
      ) : (
        <View style={styles.chatArea}>
          <ScrollView style={styles.messageList} contentContainerStyle={{ gap: 10 }}>
            <View style={styles.assistantBubble}><Text style={styles.bubbleText}>Welcome to GistME Chat. What would you like to explore today?</Text></View>
            {messages.map((m, i) => <View key={i} style={styles.userBubble}><Text style={styles.bubbleText}>{m}</Text></View>)}
          </ScrollView>
          <View style={styles.composer}>
            <TextInput value={message} onChangeText={setMessage} placeholder="Write a message..." placeholderTextColor={COLORS.muted} style={styles.input} />
            <Pressable style={styles.sendButton} onPress={() => { if (message.trim()) { setMessages([...messages, message.trim()]); setMessage(""); } }}><Text style={styles.sendText}>Send</Text></Pressable>
          </View>
          <Text style={styles.disclaimer}>Chat layout preview. AI responses and saved history are not connected yet.</Text>
        </View>
      )}
    </View>
  );
}

function Placeholder({ tab }: { tab: Exclude<Tab, "Communicate"> }) {
  const content = {
    Promote: ["Promote your business", "Reach customers across supported countries.", "Create a campaign", "Campaigns will be reviewed before they go live."],
    Download: ["Discover and access", "Find supported apps, websites, videos and music.", "Explore opportunities", "Only authorised downloads and eligible access methods will be offered."],
    Account: ["Your GistME account", "Manage your profile, language, preferences and wallet.", "Profile & settings", "Wallet and payments will appear after a compliant payment partner is connected."]
  }[tab];
  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>GISTME</Text>
      <Text style={styles.heading}>{content[0]}</Text>
      <Text style={styles.subtle}>{content[1]}</Text>
      <View style={styles.featureCard}>
        <Text style={styles.cardTitle}>{content[2]}</Text>
        <Text style={styles.cardBody}>{content[3]}</Text>
        <View style={styles.comingSoon}><Text style={styles.comingSoonText}>FOUNDATION IN PROGRESS</Text></View>
      </View>
    </View>
  );
}

export default function App() {
  const [tab, setTab] = useState<Tab>("Communicate");
  const [apiStatus, setApiStatus] = useState<"checking" | "online" | "offline">("checking");

  useEffect(() => {
    let active = true;
    getGistMEApiStatus()
      .then((result) => { if (active) setApiStatus(result.status === "online" ? "online" : "offline"); })
      .catch(() => { if (active) setApiStatus("offline"); });
    return () => { active = false; };
  }, []);
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={styles.app}>
        <View style={styles.brandRow}>
          <View style={styles.brandMark}><Text style={styles.brandMarkText}>G</Text></View>
          <Text style={styles.brand}>Gist<Text style={styles.brandGold}>ME</Text></Text>
          <View style={{ flex: 1 }} />
          <View style={[styles.onlineDot, apiStatus === "online" ? styles.apiOnline : apiStatus === "offline" ? styles.apiOffline : styles.apiChecking]} /><Text style={styles.onlineText}>{apiStatus === "online" ? "API ONLINE" : apiStatus === "offline" ? "API OFFLINE" : "CONNECTING"}</Text>
        </View>
        <View style={styles.content}>
          {tab === "Communicate" ? <Communicate /> : <Placeholder tab={tab} />}
        </View>
        <View style={styles.nav}>
          {(["Communicate", "Promote", "Download", "Account"] as Tab[]).map((item, i) => (
            <Pressable key={item} style={styles.navItem} onPress={() => setTab(item)}>
              <Text style={[styles.navIcon, tab === item && styles.navSelected]}>{["◉", "↗", "↓", "○"][i]}</Text>
              <Text style={[styles.navLabel, tab === item && styles.navSelected]}>{item}</Text>
              {tab === item && <View style={styles.navIndicator} />}
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  app: { flex: 1, backgroundColor: COLORS.bg },
  brandRow: { height: 62, flexDirection: "row", alignItems: "center", paddingHorizontal: 22, borderBottomWidth: 1, borderBottomColor: COLORS.line },
  brandMark: { width: 30, height: 30, borderRadius: 10, backgroundColor: COLORS.green, alignItems: "center", justifyContent: "center", marginRight: 9 },
  brandMarkText: { color: COLORS.bg, fontWeight: "900", fontSize: 19 },
  brand: { color: COLORS.white, fontSize: 21, fontWeight: "800", letterSpacing: 0.3 },
  brandGold: { color: COLORS.gold },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.green, marginRight: 6 },
  onlineText: { color: COLORS.muted, fontSize: 10, letterSpacing: 1.1 },
  apiOnline: { backgroundColor: COLORS.green },
  apiOffline: { backgroundColor: "#E58A72" },
  apiChecking: { backgroundColor: COLORS.gold },
  content: { flex: 1 },
  screen: { flex: 1, paddingHorizontal: 22, paddingTop: 24 },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  eyebrow: { color: COLORS.gold, fontSize: 10, fontWeight: "800", letterSpacing: 2 },
  heading: { color: COLORS.white, fontSize: 27, fontWeight: "800", marginTop: 5 },
  modeButton: { borderWidth: 1, borderColor: COLORS.gold, borderRadius: 18, paddingHorizontal: 15, paddingVertical: 9 },
  modeButtonText: { color: COLORS.gold, fontWeight: "700", fontSize: 12 },
  voiceArea: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: 24 },
  greeting: { color: COLORS.white, fontSize: 21, fontWeight: "700", textAlign: "center", marginTop: 18 },
  subtle: { color: COLORS.muted, fontSize: 13, lineHeight: 21, marginTop: 10 },
  orbStage: { height: 250, width: 250, alignItems: "center", justifyContent: "center", marginVertical: 10 },
  orbGlow: { height: 190, width: 190, borderRadius: 100, backgroundColor: "#0B6248", alignItems: "center", justifyContent: "center", shadowColor: COLORS.green, shadowOpacity: 0.7, shadowRadius: 38, shadowOffset: { width: 0, height: 0 }, elevation: 18 },
  orbCore: { height: 150, width: 150, borderRadius: 80, backgroundColor: "#20C88E", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#A2FFDC" },
  orbHighlight: { position: "absolute", top: 19, left: 35, width: 68, height: 30, borderRadius: 40, backgroundColor: "#B4FFE2", opacity: 0.42, transform: [{ rotate: "-25deg" }] },
  orbDot: { width: 26, height: 26, borderRadius: 15, backgroundColor: "#E6FFF5", opacity: 0.9 },
  status: { color: COLORS.green, fontSize: 10, letterSpacing: 2.4, fontWeight: "800" },
  voiceNote: { color: COLORS.muted, fontSize: 12, marginTop: 9 },
  micButton: { marginTop: 24, backgroundColor: COLORS.green, borderRadius: 30, minWidth: 190, paddingVertical: 15, paddingHorizontal: 24, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 },
  micActive: { backgroundColor: COLORS.gold },
  micIcon: { color: COLORS.bg, fontSize: 15, fontWeight: "900" },
  micText: { color: COLORS.bg, fontSize: 14, fontWeight: "800" },
  disclaimer: { color: "#789789", fontSize: 10, textAlign: "center", lineHeight: 15, marginTop: 13, paddingHorizontal: 12 },
  chatArea: { flex: 1, marginTop: 20, marginBottom: 18 },
  messageList: { flex: 1 },
  assistantBubble: { alignSelf: "flex-start", backgroundColor: COLORS.panel2, padding: 14, borderRadius: 16, maxWidth: "88%" },
  userBubble: { alignSelf: "flex-end", backgroundColor: "#176C50", padding: 14, borderRadius: 16, maxWidth: "88%" },
  bubbleText: { color: COLORS.white, fontSize: 14, lineHeight: 21 },
  composer: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.panel, borderRadius: 18, padding: 6, marginTop: 12 },
  input: { flex: 1, color: COLORS.white, paddingHorizontal: 12, paddingVertical: 10 },
  sendButton: { backgroundColor: COLORS.green, borderRadius: 13, paddingHorizontal: 16, paddingVertical: 11 },
  sendText: { color: COLORS.bg, fontWeight: "800" },
  featureCard: { marginTop: 30, backgroundColor: COLORS.panel, borderRadius: 22, borderWidth: 1, borderColor: COLORS.line, padding: 20 },
  cardTitle: { color: COLORS.white, fontSize: 18, fontWeight: "800" },
  cardBody: { color: COLORS.muted, fontSize: 13, lineHeight: 21, marginTop: 9 },
  comingSoon: { alignSelf: "flex-start", backgroundColor: "#183F31", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, marginTop: 20 },
  comingSoonText: { color: COLORS.green, fontSize: 9, letterSpacing: 1.2, fontWeight: "800" },
  nav: { height: 72, backgroundColor: "#081F17", borderTopWidth: 1, borderTopColor: COLORS.line, flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 6 },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center", height: 65, gap: 3 },
  navIcon: { color: COLORS.muted, fontSize: 19 },
  navLabel: { color: COLORS.muted, fontSize: 9, fontWeight: "600" },
  navSelected: { color: COLORS.green, fontWeight: "900" },
  navIndicator: { position: "absolute", bottom: 0, width: 20, height: 2, borderRadius: 2, backgroundColor: COLORS.green }
});
