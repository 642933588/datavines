import { getHttp } from '@Editor/http';
import { createHashHistory } from 'history';
import shareData from 'src/utils/shareData';
import { DV_STORAGE_LOGIN } from 'src/utils/constants';
import store, { RootReducer } from '@/store';
import cookies from 'js-cookie';

export const history = createHashHistory();

const refreshToken = (newToken: string) => {
    const { userReducer } = store.getState() as RootReducer;
    const loginInfo = userReducer.loginInfo || {};
    if (loginInfo.token) {
        const newLoginInfo = { ...loginInfo, token: newToken };
        Promise.resolve().then(() => {
            store.dispatch({
                type: 'save_login',
                payload: newLoginInfo,
            });
            shareData.sessionSet(DV_STORAGE_LOGIN, newLoginInfo);
        });
    }
};

export const $http = getHttp({
    baseURL: '/prod-api/datavines/api/v1',
    requestInterceptor(config) {
        const { userReducer, commonReducer } = store.getState() as RootReducer;
        const loginInfo = userReducer.loginInfo || {};
        const { locale } = commonReducer;
        if (cookies.get('Authorization')) {
            config.headers.Authorization = `Bearer ${cookies.get('Authorization')}`;
        }
        if (locale) {
            config.headers.language = locale;
        }
        return config;
    },

});
