
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
  Linking,
  useWindowDimensions,
  Alert,
} from "react-native";

import theme from "./theme";

export default function App() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
  ];

  const email = "mohammedsahilpvt@gmail.com";
  const linkedin = "https://www.linkedin.com/in/mdsahil7";

  const openEmail = async () => {
    try {
      await Linking.openURL(`mailto:${email}`);
    } catch {
      Alert.alert("Error", "Unable to open email application.");
    }
  };

  const openLinkedIn = async () => {
    try {
      await Linking.openURL(linkedin);
    } catch {
      Alert.alert("Error", "Unable to open LinkedIn.");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        isLandscape && styles.landscapeContainer,
      ]}
    >
      <View
        style={[
          styles.card,
          isLandscape && styles.landscapeCard,
        ]}
      >
        <View
          style={[
            styles.profileSection,
            isLandscape && styles.landscapeSection,
          ]}
        >
          <Image
            source={{
              uri: "https://i.pravatar.cc/400?img=12",
            }}
            style={styles.profileImage}
          />

          <Text style={styles.name}>
            Mohammed Sahil H
          </Text>

          <Text style={styles.role}>
            Aspiring Web Developer
          </Text>

          <Text style={styles.bio}>
            Passionate about technology, web development
            and creating innovative digital experiences.
            Always learning and improving my skills.
          </Text>
        </View>

        <View
          style={[
            styles.detailsSection,
            isLandscape && styles.landscapeSection,
          ]}
        >
          <Text style={styles.heading}>
            My Skills
          </Text>

          <View style={styles.skillsContainer}>
            {skills.map((skill) => (
              <View key={skill} style={styles.skillChip}>
                <Text style={styles.skillText}>
                  {skill}
                </Text>
              </View>
            ))}
          </View>

          <Pressable
            style={styles.emailButton}
            onPress={openEmail}
            accessibilityRole="button"
            accessibilityLabel="Send me an email"
          >
            <Text style={styles.emailText}>
              ✉ Email Me
            </Text>
          </Pressable>

          <Pressable
            style={styles.linkedinButton}
            onPress={openLinkedIn}
            accessibilityRole="button"
            accessibilityLabel="Connect with me on LinkedIn"
          >
            <Text style={styles.linkedinText}>
              in Connect on LinkedIn
            </Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.footer}>
        © 2026 Mohammed Sahil H
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing.medium,
  },

  landscapeContainer: {
    justifyContent: "flex-start",
    paddingVertical: 12,
  },

  card: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: theme.colors.card,
    padding: theme.spacing.large,
    borderRadius: theme.radius.large,
    alignItems: "center",
    gap: theme.spacing.large,
    elevation: 5,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },

  landscapeCard: {
    maxWidth: 850,
    flexDirection: "row",
    alignItems: "stretch",
    padding: 16,
    gap: 16,
  },

  landscapeSection: {
    flex: 1,
    width: "auto",
    minWidth: 0,
  },

  profileSection: {
    flex: 1,
    alignItems: "center",
    width: "100%",
  },

  detailsSection: {
    flex: 1,
    width: "100%",
    alignItems: "center",
  },

  profileImage: {
    width: 120,
    height: 120,
    borderRadius: theme.radius.round,
    borderWidth: 4,
    borderColor: theme.colors.primary,
    marginBottom: theme.spacing.medium,
  },

  name: {
    fontSize: theme.fontSizes.title,
    fontWeight: "bold",
    color: theme.colors.text,
    textAlign: "center",
  },

  role: {
    fontSize: theme.fontSizes.subtitle,
    color: theme.colors.primary,
    marginTop: theme.spacing.small,
    fontWeight: "600",
    textAlign: "center",
  },

  bio: {
    fontSize: theme.fontSizes.body,
    color: theme.colors.secondary,
    textAlign: "center",
    lineHeight: 26,
    marginTop: theme.spacing.medium,
  },

  heading: {
    fontSize: theme.fontSizes.heading,
    fontWeight: "bold",
    color: theme.colors.text,
    marginBottom: theme.spacing.medium,
  },

  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: theme.spacing.small,
  },

  skillChip: {
    backgroundColor: theme.colors.chipBackground,
    paddingVertical: 9,
    paddingHorizontal: 15,
    borderRadius: 20,
  },

  skillText: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.small,
    fontWeight: "600",
  },

  emailButton: {
    backgroundColor: theme.colors.primary,
    width: "100%",
    padding: 15,
    borderRadius: theme.radius.medium,
    alignItems: "center",
    marginTop: theme.spacing.large,
  },

  emailText: {
    color: theme.colors.white,
    fontSize: theme.fontSizes.body,
    fontWeight: "bold",
  },

  linkedinButton: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    width: "100%",
    padding: 15,
    borderRadius: theme.radius.medium,
    alignItems: "center",
    marginTop: theme.spacing.small,
  },

  linkedinText: {
    color: theme.colors.primary,
    fontSize: theme.fontSizes.body,
    fontWeight: "bold",
  },

  footer: {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.small,
    marginTop: theme.spacing.medium,
    marginBottom: theme.spacing.medium,
    textAlign: "center",
  },
});
