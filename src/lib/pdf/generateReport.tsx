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

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 30, borderBottomWidth: 1, borderBottomColor: '#e2e8f0', paddingBottom: 20 },
  brand: { fontSize: 24, fontWeight: 700, color: '#0f172a' },
  scoreBadge: { backgroundColor: '#4f46e5', color: '#ffffff', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 16, fontSize: 14, fontWeight: 700 },
  sectionTitle: { fontSize: 16, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 10, backgroundColor: '#f8fafc', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 4 },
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
  // Defensive data parsing
  const safeParse = (val: any) => {
    if (!val) return null
    if (typeof val === 'object') return val
    try { return JSON.parse(val) } catch { return null }
  }

  const brandContext = safeParse(report.brand_context)
  const summary = safeParse(report.plain_summary)
  const issues = Array.isArray(report.issues) ? report.issues : safeParse(report.issues) || []
  
  const brandName = String(brandContext?.brand_name || 'UX Analysis Report')
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>{brandName}</Text>
          <View style={styles.scoreBadge}>
            <Text>{String(report.overall_score || 0)}/100 - Grade {String(report.grade || 'N/A')}</Text>
          </View>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Executive Summary</Text>
          <Text style={{ ...styles.text, marginBottom: 10, fontWeight: 700 }}>
            {String(summary?.one_liner || 'No summary provided.')}
          </Text>
          <View style={{ flexDirection: 'row', marginBottom: 15 }}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={{ fontSize: 11, fontWeight: 700, color: '#10b981', marginBottom: 6 }}>What Works</Text>
              {(summary?.what_works || []).map((item: any, i: number) => (
                <View key={i} style={styles.listItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.listItemContent}>{String(item)}</Text>
                </View>
              ))}
            </View>
            <View style={{ flex: 1, paddingLeft: 10, borderLeftWidth: 1, borderColor: '#e2e8f0' }}>
              <Text style={{ fontSize: 11, fontWeight: 700, color: '#ef4444', marginBottom: 6 }}>What Needs Work</Text>
              {(summary?.fix_these || []).map((item: any, i: number) => (
                <View key={i} style={styles.listItem}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.listItemContent}>{String(item)}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View>
          <Text style={styles.sectionTitle}>Identified Issues</Text>
          {(Array.isArray(issues) ? issues : []).slice(0, 8).map((issue: any, i: number) => (
            <View key={i} style={styles.issueBox}>
              <View style={styles.issueHeader}>
                <Text style={styles.issueTitle}>{String(issue?.title || 'Untitled Issue')}</Text>
                <Text style={{ fontSize: 10, fontWeight: 700, color: issue?.severity === 'critical' ? '#ef4444' : '#64748b' }}>
                  {String(issue?.severity || 'MEDIUM').toUpperCase()}
                </Text>
              </View>
              <Text style={styles.text}>{String(issue?.description || 'No description.')}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  )
}

