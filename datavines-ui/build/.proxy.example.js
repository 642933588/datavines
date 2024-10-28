

const targetMap = {
    prod: 'http://jiron-cloud.tansun.com/',
}

const getProxy = (target, host) => {
    return [
        {
            context: ['/prod-api'],
            target,
            changeOrigin: true,
            cookieDomainRewrite: host,
            // cookieDomainRewrite: 'https://****',
        },
    ]
}

module.exports = {
    targetMap,
    getProxy
}
