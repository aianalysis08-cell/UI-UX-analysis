import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  renderToStream,
} from '@react-pdf/renderer'
import type { UXReport } from '@/types/report'

// Register standard fonts
Font.register({
  family: 'Inter',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuI6fAZ9hiA.woff2', fontWeight: 700 }
  ]
})

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Inter', backgroundColor: '#ffffff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 30, borderBottomWidth: 1, borderBottomColor: '#e2e8f0', paddingBottom: 20 },
  brand: { fontSize: 24, fontWeight: 700, color: '#0f172a' },
  scoreBadge: { backgroundColor: '#4f46e5', color: '#ffffff', padding: '4 12', borderRadius: 16, fontSize: 14, fontWeight: 700 },
  sectionTitle: { fontSize: 16, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 10, backgroundColor: '#f8fafc', padding: '6 10', borderRadius: 4 },
  text: { fontSize: 10, color: '#475569', lineHeight: 1.5, marginBottom: 4 },
  listItem: { flexDirection: 'row', marginBottom: 4 },
  bullet: { width: 10, fontSize: 10, color: '#94a3b8' },
  listItemContent: { flex: 1, fontSize: 10, color: '#475569', lineHeight: 1.5 },
  issueBox: { borderWidth: 1, borderColor: '#e2e8f0', borderRadius: 6, padding: 12, marginBottom: 10 },
  issueHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  issueTitle: { fontSize: 12, fontWeight: 700, color: '#0f172a' }
})

interface ReportDocumentProps { report: UXReport }

export function GenerateReport({ report }: ReportDocumentProps) {
  const brandContext = typeof report.brand_context === 'string' ? JSON.parse(report.brand_context) : report.brand_context
  const summary = typeof report.plain_summary === 'string' ? JSON.parse(report.plain_summary) : report.plain_summary
  const issues = typeof report.issues === 'string' ? JSON.parse(report.issues) : report.issues
  
  const brandName = brandContext?.brand_name || 'UX Analysis Report'
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>{brandName}</Text>
          <View style={styles.scoreBadge}><Text>{report.overall_score}/100 - Grade {report.grade}</Text></View>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Executive Summary</Text>
          <Text style={{ ...styles.text, marginBottom: 10, fontWeight: 700 }}>{summary?.one_liner}</Text>
          <View style={{ flexDirection: 'row', marginBottom: 15 }}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={{ fontSize: 11, fontWeight: 700, color: '#10b981', marginBottom: 6 }}>What Works</Text>
              {summary?.what_works?.map((item: string, i: number) => (
                <View key={i} style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listItemContent}>{item}</Text></View>
              ))}
            </View>
            <View style={{ flex: 1, paddingLeft: 10, borderLeftWidth: 1, borderColor: '#e2e8f0' }}>
              <Text style={{ fontSize: 11, fontWeight: 700, color: '#ef4444', marginBottom: 6 }}>What Needs Work</Text>
              {summary?.fix_these?.map((item: string, i: number) => (
                <View key={i} style={styles.listItem}><Text style={styles.bullet}>•</Text><Text style={styles.listItemContent}>{item}</Text></View>
              ))}
            </View>
          </View>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Identified Issues</Text>
          {(issues || []).slice(0, 5).map((issue: any, i: number) => (
            <View key={i} style={styles.issueBox}>
              <View style={styles.issueHeader}>
                <Text style={styles.issueTitle}>{issue.title}</Text>
                <Text style={{ fontSize: 10, fontWeight: 700, color: issue.severity === 'critical' ? '#ef4444' : '#64748b' }}>{issue.severity.toUpperCase()}</Text>
              </View>
              <Text style={styles.text}>{issue.description}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  )
}

