import React, { useEffect, useState } from "react";
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, SafeAreaView,
  ScrollView, StatusBar, StyleSheet, Text, TextInput, View
} from "react-native";
import { ID } from "react-native-appwrite";
import { account } from "./src/config/appwrite";
import { ChatMessage, getGistMEApiStatus, sendGistMEMessage } from "./src/services/gistmeApi";

type Tab = "Communicate" | "Promote" | "Download" | "Account";
type User = { $id: string; name?: string; email?: string };
const C = { bg:"#071B16",panel:"#0D281F",panel2:"#12392B",green:"#35DDA3",mint:"#A2F4D4",white:"#F5FFF9",muted:"#A2BCAF",line:"#24513F",red:"#F29B85" };

function Button({label,onPress,secondary=false,disabled=false}:{label:string;onPress:()=>void;secondary?:boolean;disabled?:boolean}) {
 return <Pressable disabled={disabled} onPress={onPress} style={[styles.button,secondary&&styles.secondary,disabled&&styles.disabled]}><Text style={[styles.buttonText,secondary&&styles.secondaryText]}>{label}</Text></Pressable>;
}
function AuthPanel({onUser}:{onUser:(user:User)=>void}) {
 const [mode,setMode]=useState<"login"|"signup">("login");
 const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
 const [busy,setBusy]=useState(false); const [error,setError]=useState("");
 const submit=async()=>{
  setError("");
  if(!email.trim()||!password){setError("Enter your email and password.");return}
  if(mode==="signup"&&(!name.trim()||password.length<8)){setError("Enter your name and use at least 8 password characters.");return}
  setBusy(true);
  try{
   if(mode==="signup") await account.create({userId:ID.unique(),email:email.trim(),password,name:name.trim()});
   await account.createEmailPasswordSession({email:email.trim(),password});
   const user=await account.get(); onUser(user as User);
  }catch(e){setError(e instanceof Error?e.message:"Authentication failed. Please try again.")}
  finally{setBusy(false)}
 };
 return <View style={styles.card}>
  <Text style={styles.cardTitle}>{mode==="login"?"Welcome back":"Create your GistME account"}</Text>
  {mode==="signup"&&<TextInput value={name} onChangeText={setName} placeholder="Your full name" placeholderTextColor={C.muted} style={styles.input} autoCapitalize="words"/>}
  <TextInput value={email} onChangeText={setEmail} placeholder="Email address" placeholderTextColor={C.muted} style={styles.input} keyboardType="email-address" autoCapitalize="none"/>
  <TextInput value={password} onChangeText={setPassword} placeholder="Password (8+ characters)" placeholderTextColor={C.muted} style={styles.input} secureTextEntry/>
  {!!error&&<Text style={styles.error}>{error}</Text>}
  <Button label={busy?"Please wait…":mode==="login"?"Sign in":"Create account"} onPress={submit} disabled={busy}/>
  <Button label={mode==="login"?"New to GistME? Create account":"Already registered? Sign in"} onPress={()=>{setMode(mode==="login"?"signup":"login");setError("")}} secondary/>
  <Text style={styles.small}>Your password is sent securely to Appwrite authentication. Never share it or an OTP.</Text>
 </View>
}
function ChatPanel({apiOnline}:{apiOnline:boolean}) {
 const [input,setInput]=useState(""); const [messages,setMessages]=useState<ChatMessage[]>([]);
 const [busy,setBusy]=useState(false); const [error,setError]=useState("");
 const send=async()=>{
  const value=input.trim();if(!value||busy)return;
  const next=[...messages,{role:"user" as const,content:value}];setMessages(next);setInput("");setBusy(true);setError("");
  try{const reply=await sendGistMEMessage(next);setMessages([...next,{role:"assistant",content:reply}])}
  catch(e){setError(e instanceof Error?e.message:"Could not connect to GistME AI.")}
  finally{setBusy(false)}
 };
 return <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==="ios"?"padding":undefined}>
  <ScrollView style={{flex:1}} contentContainerStyle={{paddingBottom:12}}>
   <View style={styles.assistantBubble}><Text style={styles.bubbleText}>Hello. I'm GistME. You can talk to me about life, a challenge you're facing, a dream you want to pursue, learning, business ideas or a story you want to create. What is on your mind?</Text></View>
   {messages.map((m,i)=><View key={i} style={m.role==="user"?styles.userBubble:styles.assistantBubble}><Text style={styles.bubbleText}>{m.content}</Text></View>)}
   {busy&&<View style={styles.assistantBubble}><ActivityIndicator color={C.green}/><Text style={styles.bubbleText}> GistME is thinking…</Text></View>}
  </ScrollView>
  {!!error&&<Text style={styles.error}>{error}</Text>}
  <View style={styles.composer}><TextInput value={input} onChangeText={setInput} placeholder="Tell GistME what is on your mind…" placeholderTextColor={C.muted} style={styles.chatInput} multiline/><Pressable onPress={send} disabled={busy||!input.trim()} style={styles.send}><Text style={styles.sendText}>Send</Text></Pressable></View>
  <Text style={styles.small}>{apiOnline?"GistME AI service connected.":"AI service connection unavailable."} Chat is not yet saved to your account history.</Text>
 </KeyboardAvoidingView>
}
function AccountPanel({user,onUser}:{user:User|null;onUser:(user:User|null)=>void}) {
 const [busy,setBusy]=useState(false);
 const logout=async()=>{setBusy(true);try{await account.deleteSession({sessionId:"current"});onUser(null)}catch(e){onUser(null)}finally{setBusy(false)}};
 return <ScrollView contentContainerStyle={{paddingBottom:28}}>
  <Text style={styles.eyebrow}>YOUR PROFILE</Text><Text style={styles.heading}>Account & Wallet</Text>
  {user?<View style={styles.card}><Text style={styles.cardTitle}>Hello, {user.name||"GistME member"}</Text><Text style={styles.body}>{user.email}</Text><Button label={busy?"Signing out…":"Sign out"} onPress={logout} secondary disabled={busy}/></View>:<AuthPanel onUser={onUser}/>}
  <View style={styles.card}><Text style={styles.cardTitle}>GistME Wallet</Text><Text style={styles.balance}>₦0.00</Text><Text style={styles.body}>Wallet display is prepared, but deposits, withdrawals and transaction settlement are not active yet.</Text><Button label="Add money — coming after payment setup" onPress={()=>{}} secondary disabled/><Text style={styles.sectionTitle}>Recent transactions</Text><Text style={styles.body}>No transactions recorded.</Text></View>
  <View style={styles.card}><Text style={styles.cardTitle}>Download subscription</Text><Text style={styles.body}>First 7 days free, then subscription required. No separate per-download fee.</Text><View style={styles.priceRow}><Text style={styles.price}>₦500 / week</Text><Text style={styles.price}>₦1,500 / month</Text><Text style={styles.price}>₦18,000 / year</Text></View></View>
  <View style={styles.card}><Text style={styles.cardTitle}>Apps & websites access</Text><Text style={styles.body}>First month free, then subscription required for eligible access.</Text><View style={styles.priceRow}><Text style={styles.price}>₦500 / week</Text><Text style={styles.price}>₦1,500 / month</Text><Text style={styles.price}>₦18,000 / year</Text></View><Text style={styles.small}>Shown separately from downloads until the final entitlement arrangement is confirmed. Payments are not active.</Text></View>
 </ScrollView>
}
function MainContent({tab,apiOnline,user,onUser}:{tab:Tab;apiOnline:boolean;user:User|null;onUser:(u:User|null)=>void}) {
 const [chatMode,setChatMode]=useState(false);
 if(tab==="Communicate") return <View style={styles.screen}>
  <View style={styles.topRow}><View><Text style={styles.eyebrow}>YOUR AI COMPANION</Text><Text style={styles.heading}>Communicate</Text></View><Button label={chatMode?"Voice mode":"Chat mode"} onPress={()=>setChatMode(!chatMode)} secondary/></View>
  {chatMode?<ChatPanel apiOnline={apiOnline}/>:<View style={styles.voiceArea}><Text style={styles.greeting}>Hello. I'm here with you.</Text><Text style={styles.body}>Talk naturally. Ask, learn, plan or simply have a conversation.</Text><View style={styles.orb}><View style={styles.orbCore}/></View><Text style={styles.status}>VOICE EXPERIENCE IN DEVELOPMENT</Text><Text style={styles.small}>Live microphone conversation and spoken AI replies are not connected yet. Use Chat mode to talk to GistME AI now.</Text><Button label="Switch to Chat mode" onPress={()=>setChatMode(true)}/></View>}
 </View>;
 if(tab==="Account") return <View style={styles.screen}><AccountPanel user={user} onUser={onUser}/></View>;
 const info=tab==="Promote"?["Promote your business","Prepare professional campaigns and adverts. Campaign publishing and ad-provider connections are not active yet."]:["Discover and download","Eligible downloads use a 7-day free period followed by weekly, monthly or yearly subscription. Media generation and download delivery are being integrated."];
 return <View style={styles.screen}><Text style={styles.eyebrow}>GISTME</Text><Text style={styles.heading}>{info[0]}</Text><View style={styles.card}><Text style={styles.body}>{info[1]}</Text><Text style={styles.small}>This section is a foundation preview; no payment or media generation is activated here.</Text></View></View>
}
export default function App() {
 const [tab,setTab]=useState<Tab>("Communicate");const [apiOnline,setApiOnline]=useState(false);const [user,setUser]=useState<User|null>(null);
 useEffect(()=>{let alive=true;getGistMEApiStatus().then(s=>{if(alive)setApiOnline(s.api==="online"&&s.features?.ai_chat==="connected")}).catch(()=>{if(alive)setApiOnline(false)});account.get().then(u=>{if(alive)setUser(u as User)}).catch(()=>{});return()=>{alive=false}},[]);
 return <SafeAreaView style={styles.safe}><StatusBar barStyle="light-content" backgroundColor={C.bg}/><View style={styles.app}>
  <View style={styles.brandRow}><View style={styles.brandMark}><Text style={styles.brandMarkText}>G</Text></View><Text style={styles.brand}>GistME</Text><View style={{flex:1}}/><Text style={styles.onlineText}>{apiOnline?"AI CONNECTED":"CONNECTING"}</Text></View>
  <View style={{flex:1}}><MainContent tab={tab} apiOnline={apiOnline} user={user} onUser={setUser}/></View>
  <View style={styles.nav}>{(["Communicate","Promote","Download","Account"] as Tab[]).map((item,i)=><Pressable key={item} style={styles.navItem} onPress={()=>setTab(item)}><Text style={[styles.navIcon,tab===item&&styles.navSelected]}>{["◉","↗","↓","○"][i]}</Text><Text style={[styles.navLabel,tab===item&&styles.navSelected]}>{item}</Text></Pressable>)}</View>
 </View></SafeAreaView>
}
const styles=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg},app:{flex:1,backgroundColor:C.bg},brandRow:{height:62,flexDirection:"row",alignItems:"center",paddingHorizontal:20,borderBottomWidth:1,borderBottomColor:C.line},brandMark:{width:30,height:30,borderRadius:10,backgroundColor:C.green,alignItems:"center",justifyContent:"center",marginRight:9},brandMarkText:{color:C.bg,fontWeight:"900",fontSize:19},brand:{color:C.white,fontSize:22,fontWeight:"900",letterSpacing:-.8},onlineText:{color:C.muted,fontSize:9,letterSpacing:1},screen:{flex:1,paddingHorizontal:20,paddingTop:22},topRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},eyebrow:{color:C.green,fontSize:10,fontWeight:"900",letterSpacing:1.8},heading:{color:C.white,fontSize:27,fontWeight:"900",marginTop:5},body:{color:C.muted,fontSize:13,lineHeight:21,marginTop:9},small:{color:C.muted,fontSize:10,lineHeight:16,marginTop:12},voiceArea:{flex:1,alignItems:"center",justifyContent:"center",paddingBottom:20},greeting:{color:C.white,fontSize:22,fontWeight:"800",textAlign:"center"},orb:{width:190,height:190,borderRadius:100,backgroundColor:"#0C7652",marginVertical:30,alignItems:"center",justifyContent:"center",shadowColor:C.green,shadowOpacity:.6,shadowRadius:35,elevation:14},orbCore:{width:140,height:140,borderRadius:80,backgroundColor:C.green,borderWidth:2,borderColor:C.mint},status:{color:C.green,fontSize:10,fontWeight:"900",letterSpacing:1.5,textAlign:"center"},card:{backgroundColor:C.panel,borderRadius:19,borderWidth:1,borderColor:C.line,padding:17,marginTop:17},cardTitle:{color:C.white,fontSize:17,fontWeight:"850"},sectionTitle:{color:C.white,fontWeight:"800",marginTop:17},balance:{color:C.green,fontSize:29,fontWeight:"900",marginTop:12},input:{backgroundColor:"#102F24",borderWidth:1,borderColor:C.line,borderRadius:12,padding:13,color:C.white,marginTop:12},button:{backgroundColor:C.green,borderRadius:13,padding:14,alignItems:"center",marginTop:12},buttonText:{color:C.bg,fontWeight:"900",fontSize:13},secondary:{backgroundColor:"transparent",borderWidth:1,borderColor:C.line},secondaryText:{color:C.mint},disabled:{opacity:.45},error:{color:C.red,fontSize:12,marginTop:10},priceRow:{gap:9,marginTop:12},price:{color:C.green,fontSize:13,fontWeight:"800"},assistantBubble:{alignSelf:"flex-start",backgroundColor:C.panel2,padding:13,borderRadius:15,maxWidth:"90%",marginVertical:6},userBubble:{alignSelf:"flex-end",backgroundColor:"#176B4E",padding:13,borderRadius:15,maxWidth:"90%",marginVertical:6},bubbleText:{color:C.white,fontSize:14,lineHeight:21},composer:{flexDirection:"row",alignItems:"center",backgroundColor:C.panel,borderRadius:15,padding:6,gap:7},chatInput:{flex:1,color:C.white,maxHeight:95,paddingHorizontal:10,paddingVertical:9},send:{backgroundColor:C.green,borderRadius:11,paddingHorizontal:15,paddingVertical:11},sendText:{color:C.bg,fontWeight:"900"},nav:{height:70,backgroundColor:"#081F17",borderTopWidth:1,borderTopColor:C.line,flexDirection:"row",alignItems:"center",justifyContent:"space-around"},navItem:{flex:1,alignItems:"center",gap:4},navIcon:{color:C.muted,fontSize:19},navLabel:{color:C.muted,fontSize:9},navSelected:{color:C.green,fontWeight:"900"}
});
