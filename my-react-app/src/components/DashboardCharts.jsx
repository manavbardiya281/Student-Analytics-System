import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  ZAxis,
  AreaChart,
  Area,
} from "recharts";

import {
  Grid,
  Card,
  CardContent,
  Typography,
  useTheme,
} from "@mui/material";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

const DashboardCharts = ({ allStudents = [], highRiskStudents = [] }) => {
  const theme = useTheme();

  if (!allStudents.length) {
    return (
      <Typography variant="h6">
        No student data available
      </Typography>
    );
  }

  // =========================
  // Risk Data
  // =========================
  const riskData = allStudents.map((s) => ({
    name: s.name?.slice(0, 10) || "Unknown",
    risk: Number(s.riskScore) || 0,
  }));

  // =========================
  // KPI Data
  // =========================
  const scoreData = [
    {
      name: "Addiction Avg",
      value:
        allStudents.reduce(
          (sum, s) => sum + (Number(s.addictionScore) || 0),
          0
        ) / allStudents.length,
    },
    {
      name: "Productivity Avg",
      value:
        allStudents.reduce(
          (sum, s) => sum + (Number(s.productivityScore) || 0),
          0
        ) / allStudents.length,
    },
    {
      name: "Risk Avg",
      value:
        allStudents.reduce(
          (sum, s) => sum + (Number(s.riskScore) || 0),
          0
        ) / allStudents.length,
    },
  ];

  // =========================
  // Risk Categories
  // =========================
  const riskCategories = [
    {
      name: "Low Risk",
      value: allStudents.filter((s) => (s.riskScore || 0) <= 3).length,
    },
    {
      name: "Medium Risk",
      value: allStudents.filter(
        (s) => (s.riskScore || 0) > 3 && (s.riskScore || 0) <= 5
      ).length,
    },
    {
      name: "High Risk",
      value: highRiskStudents.length,
    },
  ];

  // =========================
  // Branch Data
  // =========================
  const branchCounts = allStudents.reduce((acc, s) => {
    const branch = s.branch || "Unknown";

    acc[branch] = (acc[branch] || 0) + 1;

    return acc;
  }, {});

  const branchData = Object.entries(branchCounts).map(
    ([name, count]) => ({
      name,
      count,
    })
  );

  // =========================
  // Study vs CGPA
  // =========================
  const studyCgpaData = allStudents.map((s) => ({
    name: s.name,
    studyHours: Number(s.studyHours) || 0,
    cgpa: Number(s.cgpa) || 0,
    riskScore: Number(s.riskScore) || 1,
  }));

  // =========================
  // Enrollment Trend
  // =========================
  const enrollmentCounts = allStudents.reduce((acc, s) => {
    const year = s.year || "N/A";

    acc[year] = (acc[year] || 0) + 1;

    return acc;
  }, {});

  const sortedEnrollmentTrend = Object.entries(enrollmentCounts).map(
    ([year, students]) => ({
      year: `Year ${year}`,
      students,
    })
  );

  return (
    <Grid container spacing={4}>
    {/* ROW 1 */}

    {/* Chart 1 */}
    <Grid item xs={12} lg={6} sx={{ display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          width: 400,
          height: 400,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardContent sx={{ height: "100%" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: theme.palette.primary.main,
            }}
          >
            Student Risk Profile
          </Typography>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={riskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                angle={-20}
                textAnchor="end"
                interval="preserveStartEnd"
                height={70}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="risk"
                fill="#FF8042"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Grid>

    {/* Chart 2 */}
    <Grid item xs={12} lg={6} sx={{ display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          width: 400,
          height: 400,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardContent sx={{ height: "100%" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: theme.palette.primary.main,
            }}
          >
            KPI Metrics
          </Typography>

          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={scoreData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius={80}
                label
              >
                {scoreData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend verticalAlign="bottom" />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Grid>

    {/* Chart 3 */}
    <Grid item xs={12} lg={6} sx={{ display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          width: 400,
          height: 400,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardContent sx={{ height: "100%" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: theme.palette.primary.main,
            }}
          >
            Risk Segmentation
          </Typography>

          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={riskCategories}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius={80}
                label
              >
                {riskCategories.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend verticalAlign="bottom" />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Grid>

    {/* ROW 2 */}

    {/* Chart 4 */}
    <Grid item xs={12} lg={6} sx={{ display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          width: 400,
          height: 400,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardContent sx={{ height: "100%" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: theme.palette.primary.main,
            }}
          >
            Students per Branch
          </Typography>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={branchData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="name"
                angle={-20}
                textAnchor="end"
                interval="preserveStartEnd"
                height={70}
              />

              <YAxis allowDecimals={false} />

              <Tooltip />
              <Legend />

              <Bar
                dataKey="count"
                fill={theme.palette.info.main}
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Grid>

    {/* Chart 5 */}
    <Grid item xs={12} lg={6} sx={{ display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          width: 400,
          height: 400,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardContent sx={{ height: "100%" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: theme.palette.primary.main,
            }}
          >
            Study Hours vs CGPA
          </Typography>

          <ResponsiveContainer width="100%" height={320}>
            <ScatterChart
              margin={{
                top: 20,
                right: 20,
                bottom: 20,
                left: 20,
              }}
            >
              <CartesianGrid />

              <XAxis
                type="number"
                dataKey="studyHours"
                name="Study Hours"
                unit=" hrs"
              />

              <YAxis
                type="number"
                dataKey="cgpa"
                name="CGPA"
                domain={[0, 10]}
              />

              <ZAxis
                type="number"
                dataKey="riskScore"
                range={[100, 500]}
              />

              <Tooltip />
              <Legend />

              <Scatter
                name="Students"
                data={studyCgpaData}
                fill={theme.palette.secondary.main}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Grid>

    {/* Chart 6 */}
    <Grid item xs={12} lg={6} sx={{ display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          width: 400,
          height: 400,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardContent sx={{ height: "100%" }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              mb: 2,
              color: theme.palette.primary.main,
            }}
          >
            Enrollment Trend by Year
          </Typography>

          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={sortedEnrollmentTrend}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="year" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="students"
                stroke={theme.palette.primary.main}
                fill={theme.palette.primary.light}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </Grid>
  </Grid>
);
}
export default DashboardCharts;