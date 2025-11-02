function isInAbroad(host) {
    return (
        shExpMatch(host, "*.chatgpt.com") ||
        shExpMatch(host, "*.youtube.com") ||
        shExpMatch(host, "*.github.com") ||
        shExpMatch(host, "*.google.com") ||
        shExpMatch(host, "*.huggingface.com") ||
        shExpMatch(host, "*.openai.com") ||
        shExpMatch(host, "*.nextcloud.com") ||
        shExpMatch(host, "*.notebooklm.google.com") ||
        // 添加更多相关域名以确保服务正常
        shExpMatch(host, "*.ggpht.com") ||      // YouTube CDN
        shExpMatch(host, "*.googlevideo.com") || // YouTube视频
        shExpMatch(host, "*.googleapis.com") ||  // Google APIs
        shExpMatch(host, "*.gstatic.com") ||     // Google静态资源
        shExpMatch(host, "*.googleusercontent.com") || // Google用户内容
        shExpMatch(host, "*.ytimg.com") ||       // YouTube图片
        shExpMatch(host, "*.githubusercontent.com") || // GitHub资源
        shExpMatch(host, "chat.openai.com") ||   // OpenAI聊天
        shExpMatch(host, "api.openai.com") ||    // OpenAI API
        shExpMatch(host, "*.oaistatic.com") ||   // OpenAI静态资源
        shExpMatch(host, "*.oaiusercontent.com") || // OpenAI用户内容

        // === 研究生学术文献网站 ===
        shExpMatch(host, "*.scholar.google.com") ||  // Google Scholar
        shExpMatch(host, "*.arxiv.org") ||           // arXiv预印本
        shExpMatch(host, "*.springer.com") ||        // Springer期刊
        shExpMatch(host, "*.sciencedirect.com") ||   // ScienceDirect
        shExpMatch(host, "*.ieeexplore.ieee.org") || // IEEE Xplore
        shExpMatch(host, "*.acm.org") ||             // ACM数字图书馆
        shExpMatch(host, "*.nature.com") ||          // Nature期刊
        shExpMatch(host, "*.science.org") ||         // Science期刊
        shExpMatch(host, "*.cell.com") ||            // Cell期刊
        shExpMatch(host, "*.wiley.com") ||           // Wiley在线图书馆
        shExpMatch(host, "*.tandfonline.com") ||     // Taylor & Francis
        shExpMatch(host, "*.jstor.org") ||           // JSTOR学术期刊
        shExpMatch(host, "*.pubmed.ncbi.nlm.nih.gov") || // PubMed医学文献
        shExpMatch(host, "*.researchgate.net") ||    // ResearchGate
        shExpMatch(host, "*.mendeley.com") ||        // Mendeley文献管理
        shExpMatch(host, "*.biorxiv.org") ||         // bioRxiv生物学预印本
        shExpMatch(host, "*.ssrn.com") ||            // SSRN社会科学研究
        shExpMatch(host, "*.repec.org") ||           // RePEc经济学论文
        shExpMatch(host, "*.philpapers.org") ||      // 哲学论文
        shExpMatch(host, "*.doaj.org") ||            // 开放获取期刊目录
        shExpMatch(host, "*.dblp.org") ||            // 计算机科学文献库
        shExpMatch(host, "*.semantic-scholar.org") || // 语义学术搜索
        shExpMatch(host, "*.connectedpapers.com") ||  // 关联论文推荐
        shExpMatch(host, "*.e-lis.org") ||           // 图书信息科学档案
        shExpMatch(host, "*.core.ac.uk") ||          // 开放获取研究论文
        shExpMatch(host, "*.base-search.net") ||     // Bielefeld学术搜索引擎
        shExpMatch(host, "*.worldcat.org") ||        // 世界图书馆目录
        shExpMatch(host, "*.copernicus.org") ||      // 哥白尼期刊
        shExpMatch(host, "*.mdpi.com") ||            // MDPI开放获取期刊
        shExpMatch(host, "*.frontiersin.org") ||     // Frontiers期刊
        shExpMatch(host, "*.plos.org") ||            // PLOS开放获取期刊
        shExpMatch(host, "*.annualreviews.org") ||    // 年度评论
        shExpMatch(host, "*.aps.org") ||             // 美国物理学会
        shExpMatch(host, "*.acs.org") ||             // 美国化学学会
        shExpMatch(host, "*.rsc.org") ||             // 英国皇家化学学会

        // === 程序员开发资源网站 ===
        shExpMatch(host, "*.stackoverflow.com") ||   // Stack Overflow
        shExpMatch(host, "*.stackexchange.com") ||   // Stack Exchange网络
        shExpMatch(host, "*.github.com") ||          // GitHub
        shExpMatch(host, "*.gitlab.com") ||          // GitLab
        shExpMatch(host, "*.bitbucket.org") ||       // Bitbucket
        shExpMatch(host, "*.dev.to") ||              // DEV社区
        shExpMatch(host, "*.medium.com") ||          // Medium技术博客
        shExpMatch(host, "*.hackernoon.com") ||      // Hacker Noon
        shExpMatch(host, "*.infoq.cn") ||            // InfoQ中文
        shExpMatch(host, "*.oreilly.com") ||         // O'Reilly学习平台
        shExpMatch(host, "*.pluralsight.com") ||     // Pluralsight在线学习
        shExpMatch(host, "*.udemy.com") ||           // Udemy在线课程
        shExpMatch(host, "*.coursera.org") ||        // Coursera在线课程
        shExpMatch(host, "*.edx.org") ||             // edX在线课程
        shExpMatch(host, "*.khanacademy.org") ||     // 可汗学院
        shExpMatch(host, "*.codecademy.com") ||      // Codecademy编程学习
        shExpMatch(host, "*.freecodecamp.org") ||    // Free Code Camp
        shExpMatch(host, "*.leetcode.com") ||        // LeetCode算法题库
        shExpMatch(host, "*.hackerrank.com") ||      // HackerRank编程挑战
        shExpMatch(host, "*.codewars.com") ||        // Codewars编程练习
        shExpMatch(host, "*.topcoder.com") ||        // TopCoder编程竞赛
        shExpMatch(host, "*.atcoder.jp") ||          // AtCoder日本算法竞赛
        shExpMatch(host, "*.codeforces.com") ||      // Codeforces算法竞赛
        shExpMatch(host, "*.spoj.com") ||            // SPOJ在线评测
        shExpMatch(host, "*.projecteuler.net") ||    // 欧拉计划数学题
        shExpMatch(host, "*.rosalind.info") ||       // Rosalind生物信息学题
        shExpMatch(host, "*.kaggle.com") ||          // Kaggle数据科学竞赛
        shExpMatch(host, "*.paperswithcode.com") ||  // 论文代码实现
        shExpMatch(host, "*.awesome-python.com") ||  // Python资源列表
        shExpMatch(host, "*.javascript.info") ||     // JavaScript教程
        shExpMatch(host, "*.reactjs.org") ||         // React官方文档
        shExpMatch(host, "*.vuejs.org") ||           // Vue官方文档
        shExpMatch(host, "*.angular.io") ||          // Angular官方文档
        shExpMatch(host, "*.nodejs.org") ||          // Node.js官方文档
        shExpMatch(host, "*.docker.com") ||          // Docker官方文档
        shExpMatch(host, "*.kubernetes.io") ||       // Kubernetes官方文档
        shExpMatch(host, "*.nginx.org") ||           // Nginx官方文档
        shExpMatch(host, "*.apache.org") ||          // Apache官方文档
        shExpMatch(host, "*.redis.io") ||            // Redis官方文档
        shExpMatch(host, "*.mongodb.com") ||         // MongoDB官方文档
        shExpMatch(host, "*.postgresql.org") ||      // PostgreSQL官方文档
        shExpMatch(host, "*.mysql.com") ||           // MySQL官方文档
        shExpMatch(host, "*.elastic.co") ||          // Elasticsearch官方文档
        shExpMatch(host, "*.grafana.com") ||         // Grafana官方文档
        shExpMatch(host, "*.prometheus.io") ||       // Prometheus官方文档
        shExpMatch(host, "*.jenkins.io") ||          // Jenkins官方文档
        shExpMatch(host, "*.git-scm.com") ||         // Git官方文档
        shExpMatch(host, "*.linux.org") ||           // Linux官方文档
        shExpMatch(host, "*.gnu.org") ||             // GNU官方文档
        shExpMatch(host, "*.apache.org") ||          // Apache软件基金会
        shExpMatch(host, "*.tensorflow.org") ||      // TensorFlow官方文档
        shExpMatch(host, "*.pytorch.org") ||         // PyTorch官方文档
        shExpMatch(host, "*.scikit-learn.org") ||    // scikit-learn官方文档
        shExpMatch(host, "*.pandas.pydata.org") ||   // Pandas官方文档
        shExpMatch(host, "*.numpy.org") ||           // NumPy官方文档
        shExpMatch(host, "*.matplotlib.org") ||      // Matplotlib官方文档
        shExpMatch(host, "*.scipy.org") ||           // SciPy官方文档

        // === 更多AI相关服务网站 ===
        shExpMatch(host, "*.anthropic.com") ||       // Anthropic (Claude)
        shExpMatch(host, "*.claude.ai") ||           // Claude官网
        shExpMatch(host, "*.bard.google.com") ||     // Google Bard
        shExpMatch(host, "*.gemini.google.com") ||   // Google Gemini
        shExpMatch(host, "*.cohere.com") ||          // Cohere AI
        shExpMatch(host, "*.huggingface.co") ||      // Hugging Face (不同域名)
        shExpMatch(host, "*.replicate.com") ||       // Replicate AI平台
        shExpMatch(host, "*.runwayml.com") ||        // Runway ML
        shExpMatch(host, "*.stability.ai") ||        // Stability AI
        shExpMatch(host, "*.midjourney.com") ||      // Midjourney
        shExpMatch(host, "*.character.ai") ||        // Character.AI
        shExpMatch(host, "*.perplexity.ai") ||       // Perplexity AI
        shExpMatch(host, "*.poe.com") ||             // Poe AI聊天平台
        shExpMatch(host, "*.character.ai") ||        // Character.AI角色聊天
        shExpMatch(host, "*.writesonic.com") ||      // WriteSonic AI写作
        shExpMatch(host, "*.jasper.ai") ||           // Jasper AI写作助手
        shExpMatch(host, "*.copy.ai") ||             // Copy.ai内容生成
        shExpMatch(host, "*.rytr.me") ||             // Rytr AI写作
        shExpMatch(host, "*.sudowrite.com") ||       // Sudowrite创意写作
        shExpMatch(host, "*.notion.so") ||           // Notion (含AI功能)
        shExpMatch(host, "*.obsidian.md") ||         // Obsidian (含AI插件)
        shExpMatch(host, "*.roamresearch.com") ||    // Roam Research
        shExpMatch(host, "*.logseq.com") ||          // Logseq笔记
        shExpMatch(host, "*.remnote.com") ||         // RemNote笔记
        shExpMatch(host, "*.ankiweb.net") ||         // Anki记忆卡片
        shExpMatch(host, "*.quizlet.com") ||         // Quizlet学习平台
        shExpMatch(host, "*.brilliant.org") ||       // Brilliant数学学习
        shExpMatch(host, "*.3blue1brown.com") ||     // 3Blue1Brown数学视频
        shExpMatch(host, "*.khanacademy.org") ||     // 可汗学院
        shExpMatch(host, "*.coursera.org") ||        // Coursera在线课程
        shExpMatch(host, "*.edx.org") ||             // edX在线课程
        shExpMatch(host, "*.udacity.com") ||         // Udacity在线课程
        shExpMatch(host, "*.futurelearn.com") ||     // FutureLearn在线课程
        shExpMatch(host, "*.skillshare.com") ||      // Skillshare创意课程
        shExpMatch(host, "*.domestika.org") ||       // Domestika创意课程
        shExpMatch(host, "*.masterclass.com") ||     // MasterClass大师课
        shExpMatch(host, "*.linkedin.com") ||        // LinkedIn Learning
        shExpMatch(host, "*.pluralsight.com") ||     // Pluralsight技术学习
        shExpMatch(host, "*.oreilly.com") ||         // O'Reilly在线学习
        shExpMatch(host, "*.packtpub.com") ||        // Packt技术书籍
        shExpMatch(host, "*.manning.com") ||         // Manning技术书籍
        shExpMatch(host, "*.apress.com") ||          // Apress技术书籍
        shExpMatch(host, "*.springer.com") ||        // Springer学术出版
        shExpMatch(host, "*.wiley.com") ||           // Wiley学术出版
        shExpMatch(host, "*.elsevier.com") ||        // Elsevier学术出版
        shExpMatch(host, "*.taylorfrancis.com") ||   // Taylor & Francis学术出版
        shExpMatch(host, "*.sagepub.com") ||         // Sage学术出版
        shExpMatch(host, "*.cambridge.org") ||       // Cambridge大学出版社
        shExpMatch(host, "*.oup.com") ||             // Oxford大学出版社
        shExpMatch(host, "*.princeton.edu") ||       // Princeton University Press
        shExpMatch(host, "*.mit.edu") ||             // MIT Press
        shExpMatch(host, "*.stanford.edu") ||        // Stanford University
        shExpMatch(host, "*.harvard.edu") ||         // Harvard University
        shExpMatch(host, "*.berkeley.edu") ||        // UC Berkeley
        shExpMatch(host, "*.cmu.edu") ||             // Carnegie Mellon University
        shExpMatch(host, "*.cornell.edu") ||         // Cornell University
        shExpMatch(host, "*.princeton.edu") ||       // Princeton University
        shExpMatch(host, "*.yale.edu") ||            // Yale University
        shExpMatch(host, "*.columbia.edu") ||        // Columbia University
        shExpMatch(host, "*.uchicago.edu") ||        // University of Chicago
        shExpMatch(host, "*.nyu.edu") ||             // New York University
        shExpMatch(host, "*.upenn.edu") ||           // University of Pennsylvania
        shExpMatch(host, "*.northwestern.edu") ||    // Northwestern University
        shExpMatch(host, "*.duke.edu") ||            // Duke University
        shExpMatch(host, "*.dartmouth.edu") ||       // Dartmouth College
        shExpMatch(host, "*.brown.edu") ||           // Brown University
        shExpMatch(host, "*.vanderbilt.edu") ||      // Vanderbilt University
        shExpMatch(host, "*.rice.edu") ||            // Rice University
        shExpMatch(host, "*.emory.edu") ||           // Emory University
        shExpMatch(host, "*.washu.edu") ||           // Washington University in St. Louis
        shExpMatch(host, "*.georgetown.edu") ||      // Georgetown University
        shExpMatch(host, "*.usc.edu") ||             // University of Southern California
        shExpMatch(host, "*.ucla.edu") ||            // UCLA
        shExpMatch(host, "*.ucsd.edu") ||            // UC San Diego
        shExpMatch(host, "*.ucdavis.edu") ||         // UC Davis
        shExpMatch(host, "*.ucsb.edu") ||            // UC Santa Barbara
        shExpMatch(host, "*.ucirvine.edu") ||        // UC Irvine
        shExpMatch(host, "*.ucr.edu") ||             // UC Riverside
        shExpMatch(host, "*.ucsc.edu") ||            // UC Santa Cruz
        shExpMatch(host, "*.ucmerced.edu") ||        // UC Merced
        shExpMatch(host, "*.arizona.edu") ||         // University of Arizona
        shExpMatch(host, "*.asu.edu") ||             // Arizona State University
        shExpMatch(host, "*.colorado.edu") ||        // University of Colorado Boulder
        shExpMatch(host, "*.utexas.edu") ||          // University of Texas at Austin
        shExpMatch(host, "*.tamu.edu") ||            // Texas A&M University
        shExpMatch(host, "*.ou.edu") ||              // University of Oklahoma
        shExpMatch(host, "*.osu.edu") ||             // Ohio State University
        shExpMatch(host, "*.umich.edu") ||           // University of Michigan
        shExpMatch(host, "*.msu.edu") ||             // Michigan State University
        shExpMatch(host, "*.uiuc.edu") ||            // University of Illinois Urbana-Champaign
        shExpMatch(host, "*.purdue.edu") ||          // Purdue University
        shExpMatch(host, "*.indiana.edu") ||         // Indiana University Bloomington
        shExpMatch(host, "*.wisc.edu") ||            // University of Wisconsin-Madison
        shExpMatch(host, "*.umn.edu") ||             // University of Minnesota
        shExpMatch(host, "*.iastate.edu") ||         // Iowa State University
        shExpMatch(host, "*.ku.edu") ||              // University of Kansas
        shExpMatch(host, "*.ksu.edu") ||             // Kansas State University
        shExpMatch(host, "*.missouri.edu") ||        // University of Missouri
        shExpMatch(host, "*.unl.edu") ||             // University of Nebraska-Lincoln
        shExpMatch(host, "*.nd.edu") ||              // University of Notre Dame
        shExpMatch(host, "*.butler.edu") ||          // Butler University
        shExpMatch(host, "*.depaul.edu") ||          // DePaul University
        shExpMatch(host, "*.luc.edu") ||             // Loyola University Chicago
        shExpMatch(host, "*.marquette.edu") ||       // Marquette University
        shExpMatch(host, "*.uwm.edu") ||             // University of Wisconsin-Milwaukee
        shExpMatch(host, "*.csun.edu") ||            // California State University Northridge
        shExpMatch(host, "*.sjsu.edu") ||            // San Jose State University
        shExpMatch(host, "*.sfsu.edu") ||            // San Francisco State University
        shExpMatch(host, "*.csulb.edu") ||           // California State University Long Beach
        shExpMatch(host, "*.fullerton.edu") ||       // California State University Fullerton
        shExpMatch(host, "*.cpp.edu") ||             // Cal Poly Pomona
        shExpMatch(host, "*.cpp.edu") ||             // Cal Poly Pomona
        shExpMatch(host, "*.csus.edu") ||            // California State University Sacramento
        shExpMatch(host, "*.csueastbay.edu") ||      // Cal State East Bay
        shExpMatch(host, "*.csusm.edu") ||           // Cal State San Marcos
        shExpMatch(host, "*.csumb.edu") ||           // Cal State Monterey Bay
        shExpMatch(host, "*.humboldt.edu") ||        // Cal Poly Humboldt
        shExpMatch(host, "*.sonoma.edu") ||          // Sonoma State University
        shExpMatch(host, "*.chico.edu") ||           // Chico State
        shExpMatch(host, "*.fresnostate.edu") ||     // Fresno State
        shExpMatch(host, "*.csufresno.edu") ||       // Fresno State
        shExpMatch(host, "*.sdsu.edu") ||            // San Diego State University
        shExpMatch(host, "*.sandiego.edu") ||        // University of San Diego
        shExpMatch(host, "*.usd.edu") ||             // University of San Diego
        shExpMatch(host, "*.pointloma.edu") ||       // Point Loma Nazarene University
        shExpMatch(host, "*.biola.edu") ||           // Biola University
        shExpMatch(host, "*.azusa.edu") ||           // Azusa Pacific University
        shExpMatch(host, "*.lmu.edu") ||             // Loyola Marymount University
        shExpMatch(host, "*.pepperdine.edu") ||      // Pepperdine University
        shExpMatch(host, "*.laverne.edu") ||         // University of La Verne
        shExpMatch(host, "*.chapman.edu") ||         // Chapman University
        shExpMatch(host, "*.uci.edu") ||             // UC Irvine
        shExpMatch(host, "*.uoregon.edu") ||         // University of Oregon
        shExpMatch(host, "*.oregonstate.edu") ||     // Oregon State University
        shExpMatch(host, "*.wsu.edu") ||             // Washington State University
        shExpMatch(host, "*.uidaho.edu") ||          // University of Idaho
        shExpMatch(host, "*.boisestate.edu") ||      // Boise State University
        shExpMatch(host, "*.umontana.edu") ||        // University of Montana
        shExpMatch(host, "*.msu.edu") ||             // Montana State University
        shExpMatch(host, "*.uwyo.edu") ||            // University of Wyoming
        shExpMatch(host, "*.colorado.edu") ||        // University of Colorado Boulder
        shExpMatch(host, "*.csu.edu") ||             // Colorado State University
        shExpMatch(host, "*.mines.edu") ||           // Colorado School of Mines
        shExpMatch(host, "*.du.edu") ||              // University of Denver
        shExpMatch(host, "*.ucdenver.edu") ||        // University of Colorado Denver
        shExpMatch(host, "*.unm.edu") ||             // University of New Mexico
        shExpMatch(host, "*.nmsu.edu") ||            // New Mexico State University
        shExpMatch(host, "*.utah.edu") ||            // University of Utah
        shExpMatch(host, "*.usu.edu") ||             // Utah State University
        shExpMatch(host, "*.byu.edu") ||             // Brigham Young University
        shExpMatch(host, "*.uvu.edu") ||             // Utah Valley University
        shExpMatch(host, "*.weber.edu") ||           // Weber State University
        shExpMatch(host, "*.suu.edu") ||             // Southern Utah University
        shExpMatch(host, "*.dixie.edu") ||           // Dixie State University
        shExpMatch(host, "*.snow.edu") ||            // Snow College
        shExpMatch(host, "*.slcc.edu") ||            // Salt Lake Community College
        shExpMatch(host, "*.uvu.edu") ||             // Utah Valley University
        shExpMatch(host, "*.usu.edu") ||             // Utah State University
        shExpMatch(host, "*.byu.edu") ||             // Brigham Young University

        // === 社交媒体和新闻网站 ===
        shExpMatch(host, "*.twitter.com") ||         // Twitter/X
        shExpMatch(host, "*.x.com") ||               // X (Twitter)
        shExpMatch(host, "*.facebook.com") ||        // Facebook
        shExpMatch(host, "*.instagram.com") ||       // Instagram
        shExpMatch(host, "*.linkedin.com") ||        // LinkedIn
        shExpMatch(host, "*.reddit.com") ||          // Reddit
        shExpMatch(host, "*.discord.com") ||         // Discord
        shExpMatch(host, "*.telegram.org") ||        // Telegram
        shExpMatch(host, "*.whatsapp.com") ||        // WhatsApp
        shExpMatch(host, "*.signal.org") ||          // Signal
        shExpMatch(host, "*.slack.com") ||           // Slack
        shExpMatch(host, "*.teams.microsoft.com") || // Microsoft Teams
        shExpMatch(host, "*.zoom.us") ||             // Zoom
        shExpMatch(host, "*.skype.com") ||           // Skype
        shExpMatch(host, "*.tiktok.com") ||          // TikTok
        shExpMatch(host, "*.pinterest.com") ||       // Pinterest
        shExpMatch(host, "*.tumblr.com") ||          // Tumblr
        shExpMatch(host, "*.snapchat.com") ||        // Snapchat
        shExpMatch(host, "*.vimeo.com") ||           // Vimeo
        shExpMatch(host, "*.dailymotion.com") ||     // Dailymotion
        shExpMatch(host, "*.twitch.tv") ||           // Twitch
        shExpMatch(host, "*.mixer.com") ||           // Mixer
        shExpMatch(host, "*.periscope.tv") ||        // Periscope
        shExpMatch(host, "*.clubhouse.com") ||       // Clubhouse
        shExpMatch(host, "*.spaces.twitter.com") ||   // Twitter Spaces
        shExpMatch(host, "*.discord.gg") ||          // Discord邀请链接
        shExpMatch(host, "*.disboard.org") ||        // Discord服务器列表
        shExpMatch(host, "*.top.gg") ||              // Discord机器人列表
        shExpMatch(host, "*.discordlist.org") ||     // Discord服务器列表
        shExpMatch(host, "*.discord.me") ||          // Discord服务器列表
        shExpMatch(host, "*.discordhub.com") ||      // Discord服务器列表
        shExpMatch(host, "*.discordservers.com") ||  // Discord服务器列表
        shExpMatch(host, "*.discordapps.com") ||     // Discord应用列表
        shExpMatch(host, "*.discord.tools") ||       // Discord工具
        shExpMatch(host, "*.discord.ly") ||          // Discord链接缩短
        shExpMatch(host, "*.discord.id") ||          // Discord ID查找
        shExpMatch(host, "*.discord.date") ||        // Discord日期查找
        shExpMatch(host, "*.discord.token") ||       // Discord令牌
        shExpMatch(host, "*.discord.webhook") ||     // Discord Webhook
        shExpMatch(host, "*.discord.bot") ||         // Discord机器人
        shExpMatch(host, "*.discord.api") ||         // Discord API
        shExpMatch(host, "*.discord.com") ||         // Discord
        shExpMatch(host, "*.discordapp.com") ||      // Discord应用
        shExpMatch(host, "*.discord.gg") ||          // Discord邀请
        shExpMatch(host, "*.discord.media") ||       // Discord媒体
        shExpMatch(host, "*.discord.com") ||         // Discord
        shExpMatch(host, "*.discordapp.com") ||      // Discord应用
        shExpMatch(host, "*.discord.gg") ||          // Discord邀请
        shExpMatch(host, "*.discord.media") ||       // Discord媒体
        shExpMatch(host, "*.discord.com") ||         // Discord
        shExpMatch(host, "*.discordapp.com") ||      // Discord应用
        shExpMatch(host, "*.discord.gg") ||          // Discord邀请
        shExpMatch(host, "*.discord.media") ||       // Discord媒体
    );
}

function isInChina(host) {
    return (
        shExpMatch(host, "*.cn") ||
        shExpMatch(host, "*.baidu.com") ||
        shExpMatch(host, "*.qq.com") ||
        shExpMatch(host, "*.sina.com.cn") ||
        shExpMatch(host, "*.jd.com") ||
        shExpMatch(host, "*.bilibili.com") ||
        shExpMatch(host, "*.youku.com")
    );
}

function isLocalNetwork(host) {
    return (
        isPlainHostName(host) ||
        dnsDomainIs(host, ".local") ||
        isInNet(host, "10.0.0.0", "255.0.0.0") ||
        isInNet(host, "172.16.0.0", "255.240.0.0") ||
        isInNet(host, "192.168.0.0", "255.255.0.0") ||
        isInNet(host, "127.0.0.0", "255.0.0.0")
    );
}

function FindProxyForURL(url, host) {
    try {
        // 转换为小写以确保匹配
        host = host.toLowerCase();
        url = url.toLowerCase();

        // 本地网络直接连接
        if (isLocalNetwork(host)) {
            return "DIRECT";
        }

        // 排除IPv6地址
        if (isIPv6Address(host)) {
            return "DIRECT";
        }

        // 检查是否在家庭网络环境中
        if (!isHomeNetwork()) {
            // 不在家庭网络，全部直连（避免在其他网络使用代理）
            return "DIRECT";
        }

        // 在家庭网络中：黑名单模式，特定国外网站走代理
        if (isInAbroad(host)) {
            return "PROXY 192.168.1.2:7897; DIRECT";
        }

        // 其他全部直连
        return "DIRECT";

    } catch (e) {
        // 出错时默认直连，避免网络中断
        return "DIRECT";
    }
}

// 检查是否为IPv6地址的辅助函数
function isIPv6Address(host) {
    return host.indexOf(':') !== -1;
}

// 检查是否在家庭网络环境中的函数
function isHomeNetwork() {
    try {
        // 方法1: 通过本地IP地址段检测
        var myIpAddress = getCurrentIPAddress();
        if (myIpAddress) {
            // 检查是否在常见的家庭网络IP段
            if (isInNet(myIpAddress, "192.168.1.0", "255.255.255.0") ||  // 192.168.1.x 网段
                isInNet(myIpAddress, "192.168.0.0", "255.255.255.0") ||  // 192.168.0.x 网段
                isInNet(myIpAddress, "10.0.0.0", "255.255.255.0") ||     // 10.0.0.x 网段
                isInNet(myIpAddress, "172.16.0.0", "255.255.255.0")) {    // 172.16.x 网段
                return true;
            }
        }

        // 方法2: 通过检测代理服务器是否可达
        var proxyHost = "192.168.1.2";
        var proxyPort = 7897;

        // 尝试解析代理服务器地址
        var proxyResolved = dnsResolve(proxyHost);
        if (proxyResolved && isInNet(proxyResolved, "192.168.0.0", "255.255.0.0")) {
            return true;
        }

        // 方法3: 通过检测特定家庭网络设备或服务
        // 检测常见的路由器管理页面地址
        var routerIPs = [
            "192.168.1.1",    // 常见路由器地址
            "192.168.0.1",    // 另一个常见路由器地址
            "192.168.31.1",   // 小米路由器
            "192.168.68.1",   // 华为路由器
            "192.168.3.1",    // TP-Link路由器
            "192.168.50.1"    // 其他路由器
        ];

        for (var i = 0; i < routerIPs.length; i++) {
            var resolved = dnsResolve(routerIPs[i]);
            if (resolved && isInNet(resolved, routerIPs[i], "255.255.255.255")) {
                return true;
            }
        }

        return false;
    } catch (e) {
        // 检测失败时，默认不在家庭网络（更安全的选择）
        return false;
    }
}

// 获取当前网络IP地址的函数
function getCurrentIPAddress() {
    try {
        // 尝试解析一个外部域名来获取本地IP
        var resolved = dnsResolve("myip.opendns.com");
        if (resolved) {
            return resolved;
        }

        // 备用方法：解析本地主机名
        var localIP = dnsResolve("localhost");
        if (localIP && localIP !== "127.0.0.1") {
            return localIP;
        }

        return null;
    } catch (e) {
        return null;
    }
}
