const React = require('react');
const { Page, Text, View, Document, StyleSheet, Font, Link } = require('@react-pdf/renderer');

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 12,
    padding: 32,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#2787f5',
    borderRadius: 10,
    marginBottom: 24,
    padding: 24,
  },
  fullName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  jobTitle: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5,
    opacity: 0.94,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#2787f5',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: '#eee',
    paddingBottom: 4,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  label: {
    width: 120,
    color: '#666',
    fontWeight: 'bold',
    marginRight: 10,
  },
  value: {
    color: '#333',
    flex: 1,
  },
  contact: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: '#f0f7ff',
    padding: 12,
    borderRadius: 7,
    marginBottom: 18,
  },
  chip: {
    padding: '2px 8px',
    backgroundColor: '#e3edfa',
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 4,
    fontSize: 11,
    color: '#2787f5'
  },
  expItem: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ececec',
    paddingBottom: 12,
  },
  eduItem: {
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ececec',
    paddingBottom: 8,
  },
  skillCol: {
    width: '32%',
    marginRight: '2%',
  },
  skillsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    fontSize: 10,
    color: '#888'
  }
});

const ResumeTemplate = ({ data }) => {
  const {
    personalInfo,
    contactInfo,
    professionalSummary,
    education = [],
    workExperience = [],
    skills = { technical: [], soft: [], languages: [] }
  } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.fullName}>{personalInfo.fullName}</Text>
          <Text style={styles.jobTitle}>{professionalSummary.jobTitle}</Text>
        </View>

        {/* Contacts */}
        <View style={styles.contact}>
          <Text>📧 {contactInfo.email}   </Text>
          <Text>📱 {contactInfo.phone}   </Text>
          <Text>🌎 {contactInfo.country}, {contactInfo.city}   </Text>
          <Text>🎂 {personalInfo.dateOfBirth}{personalInfo.age ? ` (${personalInfo.age} лет)` : ''}   </Text>
          {personalInfo.gender && <Text>🧬 {personalInfo.gender}</Text>}
        </View>

        {/* Professional Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Профессиональное резюме</Text>
          <Text>{professionalSummary.summary}</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Опыт:</Text>
            <Text style={styles.value}>{professionalSummary.yearsOfExperience} лет</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Желаемая з/п:</Text>
            <Text style={styles.value}>{professionalSummary.desiredSalary.toLocaleString()} $</Text>
          </View>
        </View>

        {/* Work Experience */}
        {!!workExperience.length && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Опыт работы</Text>
            {workExperience.map((exp, i) => (
              <View key={i} style={styles.expItem}>
                <Text style={{ fontWeight: 'bold' }}>{exp.companyName}</Text>
                <Text>{exp.jobTitle}</Text>
                <Text style={styles.date}>{exp.startDate} — {exp.endDate || '-'}</Text>
                <Text>{exp.location}</Text>
                <Text>Обязанности: {exp.responsibilities}</Text>
                {exp.technologies && !!exp.technologies.length && (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 2 }}>
                    {exp.technologies.map((tech, idx) => (
                      <Text key={idx} style={styles.chip}>{tech}</Text>
                    ))}
                  </View>
                )}
                {exp.achievements && !!exp.achievements.length && (
                  <View>
                    <Text style={{ fontWeight: 'bold' }}>Достижения:</Text>
                    {exp.achievements.map((ach, idx) => (
                      <Text key={idx}>• {ach}</Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {!!education.length && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Образование</Text>
            {education.map((edu, i) => (
              <View key={i} style={styles.eduItem}>
                <Text style={{ fontWeight: 'bold' }}>{edu.institution}</Text>
                <Text>{edu.level} — {edu.fieldOfStudy}</Text>
                <Text style={styles.date}>{edu.startDate} — {edu.completionDate}</Text>
                <Text>Оценка: {edu.grade}</Text>
                {edu.courses && !!edu.courses.length && (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 2 }}>
                    {edu.courses.map((c, idx) => (
                      <Text key={idx} style={styles.chip}>{c}</Text>
                    ))}
                  </View>
                )}
                {edu.achievements && !!edu.achievements.length && (
                  <View>
                    <Text style={{ fontWeight: 'bold' }}>Достижения:</Text>
                    {edu.achievements.map((a, idx) => (
                      <Text key={idx}>• {a}</Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Навыки</Text>
          <View style={styles.skillsRow}>
            <View style={styles.skillCol}>
              <Text style={{ fontWeight: 'bold' }}>Технические</Text>
              {skills.technical.map((t, i) => (
                <Text key={i}>• {t}</Text>
              ))}
            </View>
            <View style={styles.skillCol}>
              <Text style={{ fontWeight: 'bold' }}>Профессиональные</Text>
              {skills.soft.map((s, i) => (
                <Text key={i}>• {s}</Text>
              ))}
            </View>
            <View style={styles.skillCol}>
              <Text style={{ fontWeight: 'bold' }}>Языки</Text>
              {skills.languages.map((l, i) => (
                <Text key={i}>• {l}</Text>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

module.exports = ResumeTemplate;