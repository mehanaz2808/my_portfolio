export const profileData = {
  name: "Mehanaz Mohammad",
  title: "Data Engineer",
  email: "mmehanaz02@gmail.com",
  phone: "816 213 1689",
  location: "St. Louis",
  education: "Master of Science in Computer Science - University of Missouri, Kansas City (Aug 2023 - May 2025)",

  summary: `I'm a Data Engineer with expertise in building scalable data pipelines and analytics infrastructure.
  I specialize in Python, SQL, Apache Spark, and cloud data platforms (AWS, Google Cloud, Azure).
  I have hands-on experience with ETL/ELT processes, data warehousing, big data processing,
  and cloud infrastructure. I'm passionate about designing robust data systems and optimizing
  data workflows for performance and scalability.`,

  experiences: [
    {
      company: "Centene Corporation",
      location: "St. Louis, MO",
      role: "Data Engineer",
      period: "Sep 2024 - Present",
      highlights: [
        "Design and develop scalable data pipelines processing 50+ TB of healthcare data daily using Apache Spark and Python",
        "Architect data warehouse solutions on AWS Redshift supporting 100+ analytical queries with sub-second response times",
        "Implement real-time streaming pipelines using Kafka for claims processing, reducing latency by 40%",
        "Optimize SQL queries and database indexes, improving ETL performance by 35%",
        "Establish data quality frameworks and monitoring systems for mission-critical data assets"
      ],
      technologies: ["Python", "Apache Spark", "SQL", "AWS Redshift", "Kafka", "Airflow", "PostgreSQL", "AWS S3", "Pandas", "PySpark"]
    },
    {
      company: "Reinsurance Group of America",
      location: "Chesterfield, MO",
      role: "Senior Data Analyst / Data Engineer",
      period: "Nov 2023 - Aug 2024",
      highlights: [
        "Developed Python-based ETL pipelines for policy administration data, processing 500M+ records monthly",
        "Built data marts and dimensional models for financial reporting and business intelligence",
        "Automated data validation and reconciliation workflows, reducing manual effort by 60%",
        "Managed cloud data platform on Google Cloud Platform (BigQuery) for analytics and reporting",
        "Collaborated with analytics teams to deliver real-time dashboards for executive leadership"
      ],
      technologies: ["Python", "SQL", "Google BigQuery", "Apache Airflow", "ETL", "Data Modeling", "Tableau", "Google Cloud"]
    },
    {
      company: "Aegon Life Insurance",
      location: "Bangalore, India",
      role: "Data Engineer",
      period: "Oct 2022 - Aug 2023",
      highlights: [
        "Designed and implemented data lakes on AWS S3 for structured and unstructured data storage",
        "Built Spark-based data processing jobs for batch and real-time analytics",
        "Established data governance frameworks and metadata management systems",
        "Optimized data pipeline performance, reducing processing time by 50%",
        "Mentored junior data engineers on best practices for scalable data engineering"
      ],
      technologies: ["Python", "Apache Spark", "AWS S3", "AWS EC2", "SQL", "Hadoop", "HDFS", "Data Lakes", "ETL"]
    },
    {
      company: "Barclays Bank",
      location: "Bangalore, India",
      role: "Data Engineer",
      period: "Jun 2021 - Sep 2022",
      highlights: [
        "Developed data pipelines for transaction data warehousing, processing 100M+ transactions daily",
        "Implemented machine learning data preparation pipelines for fraud detection models",
        "Optimized Hadoop/Spark jobs for cost-effective processing of massive datasets",
        "Created automated data quality checks and anomaly detection systems",
        "Designed dimensional data models supporting 500+ concurrent analytical queries"
      ],
      technologies: ["Python", "Apache Spark", "Hadoop", "Hive", "SQL", "AWS", "Data Warehouse", "Avro", "Parquet"]
    }
  ],

  skills: {
    "Programming Languages": ["Python", "SQL", "Java", "Scala", "Bash"],
    "Big Data & Streaming": ["Apache Spark", "Apache Kafka", "Hadoop", "Hive", "Spark SQL", "PySpark"],
    "Cloud Platforms": ["AWS (S3, EC2, Redshift, Lambda, EMR)", "Google Cloud (BigQuery, Dataflow)", "Azure Data Lake"],
    "Data Processing & ETL": ["Apache Airflow", "Python ETL", "Data Pipelines", "Data Transformation", "Workflow Orchestration"],
    "Databases & Data Warehousing": ["PostgreSQL", "MySQL", "Redshift", "BigQuery", "Snowflake", "Hive"],
    "Data Tools & Frameworks": ["Pandas", "NumPy", "Jupyter", "Git", "Docker", "Kubernetes"],
    "Methodologies": ["Data Modeling", "Data Governance", "Data Quality", "Agile/Scrum", "CI/CD for Data"]
  }
};

export const generateResponse = (query: string): React.ReactNode => {
  const lowerQuery = query.toLowerCase();

  if (lowerQuery.includes('contact') || lowerQuery.includes('email') || lowerQuery.includes('phone') || lowerQuery.includes('reach') || lowerQuery.includes('touch')) {
    return (
      <div className="space-y-4">
        <p>
          I'd love to hear from you! Feel free to reach out through any of the following channels:
        </p>
        <div className="p-6 bg-gray-50 rounded-lg border border-gray-200 space-y-4">
          <div className="space-y-2">
            <p className="text-gray-600 text-sm">📧 Email</p>
            <a href={`mailto:${profileData.email}`} className="text-blue-600 hover:text-blue-700 transition-colors font-medium">
              {profileData.email}
            </a>
          </div>
          <div className="space-y-2">
            <p className="text-gray-600 text-sm">📱 Phone</p>
            <a href={`tel:${profileData.phone}`} className="text-blue-600 hover:text-blue-700 transition-colors font-medium">
              {profileData.phone}
            </a>
          </div>
          <div className="space-y-2">
            <p className="text-gray-600 text-sm">📍 Location</p>
            <p className="text-gray-900 font-medium">{profileData.location} (Open to Relocation)</p>
          </div>
        </div>
        <p className="text-sm text-gray-600">
          Whether you have a data engineering opportunity, want to discuss data architecture, or just want to connect,
          I'm always open to new conversations!
        </p>
      </div>
    );
  }

  if (lowerQuery.includes('about') || lowerQuery.includes('who are you') || lowerQuery.includes('introduce')) {
    return (
      <div className="space-y-4">
        <p>
          I'm <strong className="text-gray-900">Mehanaz Mohammad</strong>, a data engineer based in St. Louis, Missouri.
        </p>
        <p>{profileData.summary}</p>
        <p>
          I'm currently pursuing my Master of Science in Computer Science at the University of Missouri, Kansas City,
          and working as a Data Engineer at Centene Corporation, where I design and optimize data pipelines for healthcare analytics.
        </p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-600 mb-2">Quick Facts:</p>
          <ul className="text-sm space-y-1 text-gray-700">
            <li>📍 Location: {profileData.location} (Open to Relocation)</li>
            <li>📧 Email: {profileData.email}</li>
            <li>📱 Phone: {profileData.phone}</li>
            <li>🎓 Currently pursuing: MS in Computer Science</li>
          </ul>
        </div>
      </div>
    );
  }

  if (lowerQuery.includes('experience') || lowerQuery.includes('work') || lowerQuery.includes('job')) {
    return (
      <div className="space-y-6">
        <p>
          I have extensive experience as a Data Engineer, working with leading organizations in healthcare,
          finance, and insurance sectors. Here's a summary of my professional journey:
        </p>
        {profileData.experiences.map((exp, index) => (
          <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
            <div>
              <h3 className="text-gray-900 font-semibold text-lg">{exp.role}</h3>
              <p className="text-gray-600">{exp.company} • {exp.location}</p>
              <p className="text-gray-500 text-sm">{exp.period}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Key Achievements:</p>
              <ul className="text-sm space-y-1 list-disc list-inside text-gray-700">
                {exp.highlights.slice(0, 3).map((highlight, i) => (
                  <li key={i}>{highlight}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Technologies:</p>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.slice(0, 8).map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-gray-100 rounded text-xs border border-gray-200 text-gray-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (lowerQuery.includes('skill') || lowerQuery.includes('technology') || lowerQuery.includes('tech stack')) {
    return (
      <div className="space-y-4">
        <p>
          I have a comprehensive skill set spanning data engineering, cloud platforms, and modern data technologies.
          Here's an overview of my technical expertise:
        </p>
        {Object.entries(profileData.skills).map(([category, items]) => (
          <div key={category} className="space-y-2">
            <h3 className="text-gray-900 font-semibold">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm border border-gray-200 hover:border-gray-300 transition-colors text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-700">
            I'm constantly learning and staying updated with the latest data engineering tools, practices, and technologies.
          </p>
        </div>
      </div>
    );
  }

  if (lowerQuery.includes('education') || lowerQuery.includes('study') || lowerQuery.includes('degree')) {
    return (
      <div className="space-y-4">
        <p>Here's my educational background:</p>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-2">
          <h3 className="text-gray-900 font-semibold">Master of Science in Computer Science</h3>
          <p className="text-gray-600">University of Missouri, Kansas City, USA</p>
          <p className="text-gray-500 text-sm">Aug 2023 - May 2025</p>
        </div>
        <p>
          This advanced degree has enhanced my understanding of computer science fundamentals, data systems,
          distributed computing, and advanced data engineering practices.
        </p>
      </div>
    );
  }

  if (lowerQuery.includes('project') || lowerQuery.includes('built') || lowerQuery.includes('developed')) {
    return (
      <div className="space-y-4">
        <p>
          Throughout my career, I've worked on numerous impactful data engineering projects across various domains:
        </p>
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-gray-900 font-semibold mb-2">Healthcare Data Pipeline at Centene</h3>
            <p className="text-sm mb-3 text-gray-700">
              Designed and implemented scalable data pipelines processing 50+ TB of healthcare data daily using Apache Spark and Python.
              Built real-time streaming systems for claims processing with sub-second latency.
            </p>
            <div className="flex flex-wrap gap-2">
              {["Python", "Apache Spark", "Kafka", "AWS Redshift", "Airflow"].map((tech) => (
                <span key={tech} className="px-2 py-1 bg-gray-100 rounded text-xs border border-gray-200 text-gray-700">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-gray-900 font-semibold mb-2">Data Warehouse on Google Cloud</h3>
            <p className="text-sm mb-3 text-gray-700">
              Built data warehouse infrastructure on Google BigQuery for financial analytics, supporting 500+ concurrent queries
              with real-time data ingestion and automated reporting.
            </p>
            <div className="flex flex-wrap gap-2">
              {["BigQuery", "Google Cloud", "Python", "SQL", "Data Modeling"].map((tech) => (
                <span key={tech} className="px-2 py-1 bg-gray-100 rounded text-xs border border-gray-200 text-gray-700">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (lowerQuery.includes('hire') || lowerQuery.includes('available') || lowerQuery.includes('opportunity')) {
    return (
      <div className="space-y-4">
        <p>
          Yes, I'm open to new opportunities! I'm particularly interested in roles that involve:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Building scalable data pipelines and ETL systems</li>
          <li>Data warehouse architecture and optimization</li>
          <li>Cloud data platforms and infrastructure</li>
          <li>Real-time data streaming and processing</li>
          <li>Data engineering leadership and mentoring</li>
        </ul>
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-sm text-gray-700">
            I'm based in St. Louis and open to relocation. Feel free to reach out at{' '}
            <a href={`mailto:${profileData.email}`} className="text-blue-600 hover:text-blue-700">
              {profileData.email}
            </a>{' '}
            or call me at{' '}
            <a href={`tel:${profileData.phone}`} className="text-blue-600 hover:text-blue-700">
              {profileData.phone}
            </a>
          </p>
        </div>
      </div>
    );
  }

  const keywordMap: { [key: string]: string } = {
    'python': 'skill',
    'sql': 'skill',
    'spark': 'skill',
    'data pipeline': 'experience',
    'aws': 'skill',
    'etl': 'experience',
    'data warehouse': 'skill',
    'analytics': 'skill',
    'bigquery': 'skill',
    'redshift': 'skill',
    'data lake': 'skill',
    'machine learning': 'skill',
    'kafka': 'skill',
    'airflow': 'skill',
    'hire me': 'hire',
    'available': 'hire',
    'open roles': 'hire',
    'data engineering': 'skill',
  };

  for (const [keyword, category] of Object.entries(keywordMap)) {
    if (lowerQuery.includes(keyword)) {
      if (category === 'skill') {
        return generateResponse('What technical skills do you have?');
      } else if (category === 'experience') {
        return generateResponse('What is your professional experience?');
      } else if (category === 'project') {
        return generateResponse('What projects have you worked on?');
      } else if (category === 'hire') {
        return generateResponse('Are you available for hire?');
      }
    }
  }

  return (
    <div className="space-y-4">
      <p>
        That's an interesting question! While I may not have a specific answer prepared for that,
        I'd be happy to discuss it further. Here are some topics I can help you with:
      </p>
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        <li>My professional experience and work history</li>
        <li>Technical skills and expertise in data engineering</li>
        <li>Projects I've worked on</li>
        <li>Education and qualifications</li>
        <li>How to get in touch with me</li>
      </ul>
      <p className="text-sm text-gray-600">
        Feel free to ask me anything about these topics, or rephrase your question!
      </p>
    </div>
  );
};
