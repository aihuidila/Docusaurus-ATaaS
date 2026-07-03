import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: '多渠道管理',
    emoji: '🔌',
    description: (
      <>
        统一管理 OpenAI、Claude、Gemini 等 AI 服务商渠道，
        支持 API Key 配置、模型选择、批量操作与渠道测试。
      </>
    ),
  },
  {
    title: '用户与权限',
    emoji: '👥',
    description: (
      <>
        完善的用户管理系统，支持按组分配模型、
        设置倍率与定价策略，灵活控制资源访问权限。
      </>
    ),
  },
  {
    title: '模型与定价',
    emoji: '⚡',
    description: (
      <>
        灵活的模型分组、倍率计费和定价策略，
        支持按比例分组计费和模型级别价格调整。
      </>
    ),
  },
  {
    title: '数据看板',
    emoji: '📊',
    description: (
      <>
        可视化数据看板，实时展示 API 调用量、
        响应时间、Token 消耗等关键业务指标。
      </>
    ),
  },
  {
    title: '日志与统计',
    emoji: '📝',
    description: (
      <>
        详细的日志记录和统计分析功能，
        搜索过滤、批量操作，追踪每一次 API 调用。
      </>
    ),
  },
  {
    title: '性能监控',
    emoji: '📈',
    description: (
      <>
        实时监控各渠道响应时间与健康状态，
        及时发现问题，确保服务高可用性。
      </>
    ),
  },
];

function Feature({emoji, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.featureCard}>
        <div className={styles.featureIcon}>{emoji}</div>
        <Heading as="h3" className={styles.featureTitle}>{title}</Heading>
        <p className={styles.featureDesc}>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="text--center margin-bottom--xl">
          <Heading as="h2" className={styles.sectionTitle}>
            ATaaS 核心功能
          </Heading>
          <p className={styles.sectionSubtitle}>
            一站式 AI 服务代理管理平台，让渠道管理更高效
          </p>
        </div>
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}