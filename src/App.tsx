

function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航栏 */}
      <nav className="bg-white h-15 px-8 flex items-center gap-6">
        <div className="nav-item">
          <div className="nav-item-icon bg-warning"></div>
          <span className="nav-item-text">财富号</span>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon bg-danger"></div>
          <span className="nav-item-text">热门股票</span>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon bg-warning"></div>
          <span className="nav-item-text">热门板块</span>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon bg-info"></div>
          <span className="nav-item-text">ETF专区</span>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon bg-info"></div>
          <span className="nav-item-text">打新日历</span>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon bg-info"></div>
          <span className="nav-item-text">热门ETF</span>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon bg-muted"></div>
          <span className="nav-item-text">更多</span>
        </div>
      </nav>

      {/* A股市场行情概览 */}
      <section className="py-6 px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 核心指数 */}
          <div className="card">
            <h3 className="card-title">核心指数</h3>
            
            {/* 上证指数 */}
            <div className="stock-index">
              <div className="index-header">
                <span className="index-name">上证指数</span>
                <span className="index-value">3,085.24</span>
                <span className="index-change positive">+1.23% ↑</span>
              </div>
              <div className="index-details">
                <div className="index-detail-item">
                  <span className="index-detail-label">昨收</span>
                  <span className="index-detail-value">3,048.62</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最高</span>
                  <span className="index-detail-value high">3,098.45</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最低</span>
                  <span className="index-detail-value low">3,042.18</span>
                </div>
              </div>
              <div className="index-chart">
                <span className="index-chart-text">▁▃▄▆▅▆▇</span>
              </div>
              <div className="index-timeline">
                <span>9:30</span>
                <span>11:30</span>
                <span>13:00</span>
                <span>15:00</span>
              </div>
            </div>

            {/* 深证成指 */}
            <div className="stock-index">
              <div className="index-header">
                <span className="index-name">深证成指</span>
                <span className="index-value">10,124.56</span>
                <span className="index-change positive">+0.98% ↑</span>
              </div>
              <div className="index-details">
                <div className="index-detail-item">
                  <span className="index-detail-label">昨收</span>
                  <span className="index-detail-value">10,032.28</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最高</span>
                  <span className="index-detail-value high">10,156.78</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最低</span>
                  <span className="index-detail-value low">10,018.52</span>
                </div>
              </div>
              <div className="index-chart">
                <span className="index-chart-text">▃▄▆▇▆▅▄▅</span>
              </div>
              <div className="index-timeline">
                <span>9:30</span>
                <span>11:30</span>
                <span>13:00</span>
                <span>15:00</span>
              </div>
            </div>

            {/* 创业板指 */}
            <div className="stock-index">
              <div className="index-header">
                <span className="index-name">创业板指</span>
                <span className="index-value">2,015.78</span>
                <span className="index-change negative">-0.15% ↓</span>
              </div>
              <div className="index-details">
                <div className="index-detail-item">
                  <span className="index-detail-label">昨收</span>
                  <span className="index-detail-value">2,019.01</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最高</span>
                  <span className="index-detail-value high">2,025.88</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最低</span>
                  <span className="index-detail-value low">2,012.45</span>
                </div>
              </div>
              <div className="index-chart negative">
                <span className="index-chart-text negative">▅▄▃▁▂▃▄▅</span>
              </div>
              <div className="index-timeline">
                <span>9:30</span>
                <span>11:30</span>
                <span>13:00</span>
                <span>15:00</span>
              </div>
            </div>

            {/* 科创50 */}
            <div className="stock-index">
              <div className="index-header">
                <span className="index-name">科创50</span>
                <span className="index-value">985.32</span>
                <span className="index-change positive">+2.05% ↑</span>
              </div>
              <div className="index-details">
                <div className="index-detail-item">
                  <span className="index-detail-label">昨收</span>
                  <span className="index-detail-value">982.15</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最高</span>
                  <span className="index-detail-value high">988.56</span>
                </div>
                <div className="index-detail-item">
                  <span className="index-detail-label">最低</span>
                  <span className="index-detail-value low">979.32</span>
                </div>
              </div>
              <div className="index-chart">
                <span className="index-chart-text">▁▃▅▇▆▅▃</span>
              </div>
              <div className="index-timeline">
                <span>9:30</span>
                <span>11:30</span>
                <span>13:00</span>
                <span>15:00</span>
              </div>
            </div>
          </div>

          {/* 主力资金监控 */}
          <div className="card">
            <h3 className="fund-title">主力资金监控</h3>
            
            {/* 主力净流入 */}
            <div className="fund-item">
              <span className="fund-label">主力净流入</span>
              <div className="flex items-center gap-2">
                <span className="fund-value">+156.8亿</span>
                <div className="fund-change">
                  <span>↑</span>
                  <span>+45.2%</span>
                </div>
              </div>
            </div>

            {/* 北向资金 */}
            <div className="fund-item">
              <span className="fund-label">北向资金</span>
              <span className="text-xl font-bold text-danger">+45.2亿</span>
            </div>

            {/* 5日资金流向对比 */}
            <span className="fund-flow-title">5日资金流向对比</span>
            <div className="flex gap-2">
              <div className="fund-flow-item">
                <span className="fund-flow-day">周一</span>
                <span className="fund-flow-value negative">-15亿</span>
                <div className="fund-flow-bar negative" style={{ width: '20px' }}></div>
              </div>
              <div className="fund-flow-item">
                <span className="fund-flow-day">周二</span>
                <span className="fund-flow-value positive">+23亿</span>
                <div className="fund-flow-bar positive" style={{ width: '30px' }}></div>
              </div>
              <div className="fund-flow-item">
                <span className="fund-flow-day">周三</span>
                <span className="fund-flow-value positive">+45亿</span>
                <div className="fund-flow-bar positive" style={{ width: '50px' }}></div>
              </div>
              <div className="fund-flow-item">
                <span className="fund-flow-day">周四</span>
                <span className="fund-flow-value positive">+32亿</span>
                <div className="fund-flow-bar positive" style={{ width: '40px' }}></div>
              </div>
              <div className="fund-flow-item">
                <span className="fund-flow-day">周五</span>
                <span className="fund-flow-value positive">+89亿</span>
                <div className="fund-flow-bar positive" style={{ width: '60px' }}></div>
              </div>
            </div>

            {/* 机构买入TOP3板块 */}
            <span className="inst-buy-title">机构买入TOP3板块</span>
            <div className="space-y-2">
              <div className="inst-buy-item">
                <div className="inst-buy-rank bg-warning">1</div>
                <span className="inst-buy-name">半导体</span>
                <span className="inst-buy-amount">+45亿</span>
                <div className="inst-buy-bar" style={{ width: '80px' }}></div>
              </div>
              <div className="inst-buy-item">
                <div className="inst-buy-rank bg-muted">2</div>
                <span className="inst-buy-name">人工智能</span>
                <span className="inst-buy-amount">+32亿</span>
                <div className="inst-buy-bar" style={{ width: '58px' }}></div>
              </div>
              <div className="inst-buy-item">
                <div className="inst-buy-rank bg-[#CD7F32]">3</div>
                <span className="inst-buy-name">新能源车</span>
                <span className="inst-buy-amount">+28亿</span>
                <div className="inst-buy-bar" style={{ width: '50px' }}></div>
              </div>
            </div>

            {/* 北向资金明细 */}
            <span className="northbound-title">北向资金明细</span>
            <div className="space-y-2">
              <div className="northbound-item">
                <span className="northbound-label">沪股通</span>
                <div className="northbound-value">
                  <span>↑</span>
                  <span>+28.5亿</span>
                </div>
              </div>
              <div className="northbound-item">
                <span className="northbound-label">深股通</span>
                <div className="northbound-value">
                  <span>↑</span>
                  <span>+16.7亿</span>
                </div>
              </div>
              <div className="northbound-item bg-[#FFF5F5]">
                <span className="northbound-label text-danger">净买入</span>
                <div className="northbound-value font-bold">
                  <span>↑</span>
                  <span>+45.2亿</span>
                </div>
              </div>
            </div>

            {/* 机构资金流向 */}
            <span className="inst-type-title">机构资金流向</span>
            <div className="space-y-1">
              <div className="inst-type-item">
                <span className="inst-type-label">公募基金</span>
                <div className="inst-type-bar" style={{ width: '60px' }}></div>
                <span className="inst-type-value">+32.5亿</span>
              </div>
              <div className="inst-type-item">
                <span className="inst-type-label">保险资金</span>
                <div className="inst-type-bar" style={{ width: '45px' }}></div>
                <span className="inst-type-value">+18.2亿</span>
              </div>
              <div className="inst-type-item">
                <span className="inst-type-label">QFII/RQFII</span>
                <div className="inst-type-bar" style={{ width: '28px' }}></div>
                <span className="inst-type-value">+8.6亿</span>
              </div>
              <div className="inst-type-item">
                <span className="inst-type-label">社保基金</span>
                <div className="inst-type-bar" style={{ width: '20px' }}></div>
                <span className="inst-type-value">+5.8亿</span>
              </div>
            </div>
          </div>

          {/* 涨跌统计 */}
          <div className="card">
            <h3 className="stats-title">涨跌统计</h3>
            
            {/* 成交额 */}
            <div className="volume-section">
              <span className="volume-title">成交额</span>
              <div className="volume-main">
                <span className="volume-value">30,852亿</span>
                <div className="volume-change">
                  <span>↑</span>
                  <span>+12.5%</span>
                </div>
                <span className="volume-tag">放量</span>
              </div>
            </div>

            {/* 上涨/下跌统计 */}
            <div className="core-stats">
              <div className="stat-item">
                <span className="stat-label up">上涨</span>
                <span className="stat-value up">3,944</span>
                <span className="stat-sub up">涨停 123家</span>
              </div>
              <div className="stats-divider"></div>
              <div className="stat-item">
                <span className="stat-label down">下跌</span>
                <span className="stat-value down">1,395</span>
                <span className="stat-sub down">跌停 3家</span>
              </div>
            </div>

            {/* 涨跌比 */}
            <div className="overall-bar">
              <div className="overall-bar-up" style={{ width: '73.9%' }}></div>
              <div className="overall-bar-down" style={{ width: '26.1%' }}></div>
            </div>
            <div className="ratio-text">涨跌比 2.83:1</div>

            {/* 换手率 */}
            <div className="progress-section">
              <div className="turnover-section">
                <span className="turnover-label">换手率</span>
                <span className="turnover-value">8.5%</span>
              </div>
              
              {/* 涨跌分布 */}
              <span className="progress-label">涨跌分布</span>
              <div className="progress-legend">
                <div className="legend-item">
                  <div className="legend-dot up"></div>
                  <span className="legend-text up">涨 3,944家 (73.9%)</span>
                </div>
                <div className="legend-item">
                  <div className="legend-dot down"></div>
                  <span className="legend-text down">跌 1,395家 (26.1%)</span>
                </div>
              </div>
              <div className="new-progress">
                <div className="new-progress-up" style={{ width: '73.9%' }}></div>
                <div className="new-progress-down" style={{ width: '26.1%' }}></div>
              </div>
            </div>

            {/* 涨幅分布 */}
            <div className="amp-dist-section">
              <span className="amp-dist-title">涨幅分布</span>
              <div className="amp-dist-item">
                <span className="amp-dist-label">&gt;3%</span>
                <span className="amp-dist-value">1,245只</span>
              </div>
              <div className="amp-dist-item">
                <span className="amp-dist-label">&gt;7%</span>
                <span className="amp-dist-value">23只</span>
              </div>
              <div className="amp-dist-item">
                <span className="amp-dist-label">&gt;9%</span>
                <span className="amp-dist-value">8只</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 市场热点资讯 */}
      <section className="px-8 mb-6">
        <div className="news-section">
          <div className="news-content">
            <div className="news-icon"></div>
            <div className="news-text">
              <span className="news-title">八部门印发《人工智能+意见》</span>
              <span className="news-desc">科创芯片景气度抬升</span>
            </div>
          </div>
          <button className="news-btn">查看全部热点</button>
          <div className="news-carousel">
            <div className="news-carousel-btn"></div>
            <div className="news-carousel-btn"></div>
          </div>
        </div>
      </section>

      {/* 词云部分 */}
      <section className="px-8 mb-8">
        <div className="wordcloud-section">
          <div className="wordcloud-header">
            <h2 className="wordcloud-title">全网热议</h2>
            <div className="wordcloud-live">LIVE</div>
          </div>
          <div className="wordcloud-container">
            <div className="wordcloud-core" style={{ top: '80px', left: '225px' }}>
              <span className="wordcloud-core-text">太空光伏</span>
            </div>
            <div className="wordcloud-item wordcloud-orange" style={{ top: '40px', left: '80px' }}>
              <span className="wordcloud-item-text">金价新高</span>
            </div>
            <div className="wordcloud-item wordcloud-orange" style={{ top: '50px', left: '390px' }}>
              <span className="wordcloud-item-text">商业航天</span>
            </div>
            <div className="wordcloud-item wordcloud-blue" style={{ top: '200px', left: '60px' }}>
              <span className="wordcloud-item-text">AI芯片</span>
            </div>
            <div className="wordcloud-item wordcloud-blue" style={{ top: '190px', left: '410px' }}>
              <span className="wordcloud-item-text">新能源</span>
            </div>
          </div>
        </div>
      </section>

      {/* 看热点 */}
      <section className="px-8 pb-12">
        <div className="hot-topics">
          <h2 className="hot-topics-title">全网热议</h2>
          <div className="discussion-grid">
            <div className="event-tracking">
              <h3 className="event-tracking-header">事件追踪</h3>
              <div className="event-item">
                <div className="event-header">
                  <span className="event-tag">值得关注</span>
                  <span className="event-stats">3篇报道 10涨:0跌</span>
                </div>
                <h4 className="event-title">特斯拉CEO马斯克在世界经济论坛年会期间表示，AI将在未来5年内改变能源行业格局</h4>
                <p className="event-summary">马斯克强调，人工智能技术的突破将大幅提升能源效率，新能源产业迎来新机遇...</p>
                <button className="event-btn">查看详情</button>
                <div className="related-section">
                  <span className="related-label">关联标的</span>
                  <div className="related-stock">
                    <span className="related-stock-name">乾照光电</span>
                    <span className="related-stock-change">+20.01%</span>
                    <span className="related-stock-desc">砷化镓太阳能电池龙头</span>
                    <div className="related-stock-stars bg-danger" style={{ width: '60px' }}></div>
                  </div>
                  <div className="related-stock">
                    <span className="related-stock-name">光伏ETF</span>
                    <span className="related-stock-change">+10.01%</span>
                    <span className="related-stock-desc">光伏产业指数</span>
                    <div className="related-stock-stars bg-danger" style={{ width: '45px' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
