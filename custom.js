function _0x34f1(_0x59fb31, _0xece499) {
    const _0x206f7d = _0x206f();
    return _0x34f1 = function (_0x34f170, _0x9805d4) {
        _0x34f170 = _0x34f170 - 0xc6;
        let _0x105332 = _0x206f7d[_0x34f170];
        return _0x105332;
    }
        ,
        _0x34f1(_0x59fb31, _0xece499);
}
const _0x2a0373 = _0x34f1;
(function (_0x5461c3, _0x3d2223) {
    const _0x348a23 = _0x34f1
        , _0x4ca0fd = _0x5461c3();
    while (!![]) {
        try {
            const _0x251d65 = -parseInt(_0x348a23(0xe1)) / 0x1 + parseInt(_0x348a23(0x106)) / 0x2 * (parseInt(_0x348a23(0x101)) / 0x3) + parseInt(_0x348a23(0xe0)) / 0x4 * (-parseInt(_0x348a23(0xf4)) / 0x5) + -parseInt(_0x348a23(0xe2)) / 0x6 * (-parseInt(_0x348a23(0xcb)) / 0x7) + -parseInt(_0x348a23(0xc8)) / 0x8 + parseInt(_0x348a23(0xf2)) / 0x9 * (parseInt(_0x348a23(0xe6)) / 0xa) + parseInt(_0x348a23(0xf7)) / 0xb;
            if (_0x251d65 === _0x3d2223)
                break;
            else
                _0x4ca0fd['push'](_0x4ca0fd['shift']());
        } catch (_0x6de7fd) {
            _0x4ca0fd['push'](_0x4ca0fd['shift']());
        }
    }
}(_0x206f, 0x19781));
function holdonOpen(_0x3712aa = 'sk-rect', _0xabb27d = _0x2a0373(0xd7), _0x49898b = 'rgba(0,0,0,0.8)', _0x70f151 = _0x2a0373(0xc9)) {
    const _0x56acdf = _0x2a0373;
    var _0x32a25f = {
        'theme': _0x3712aa,
        'message': _0xabb27d,
        'backgroundColor': _0x49898b,
        'textColor': _0x70f151
    };
    HoldOn[_0x56acdf(0xc7)](_0x32a25f);
}
; function holdonClose() {
    const _0x1820bf = _0x2a0373;
    HoldOn[_0x1820bf(0xd9)]();
}
; function showMessage(_0x271152, _0x15634c) {
    $['notify'](_0x15634c, _0x271152);
}
function _0x206f() {
    const _0xd9ffeb = ['find', 'addClass', '228gHsmGY', '96790IIeSiR', '238074iESZnj', '#submit-update-profile', '/model/authenticator', 'input:not([type=hidden]):not(:disabled)', '1323150vOdbnK', '#submit-register', '/model/forgotpassword', 'submit-forgot', 'border-gray-200', '#submit-forgot', 'reload', 'submit-2fa', '#submit-2fa-profile', 'msg', 'submit-napthe', 'verify', '9NYFTpI', 'getElementById', '7305VgcwUc', 'submit', 'rgba(0,0,0,0.8)', '1278552QpzuVP', 'submit-changepass-profile', '#submit-withdraw', 'input', 'location.href\x20=\x20\x27/\x27;', 'border-red-700', '#submit-2fa', 'submit-login', '#submit-login', 'trim', '3cFAbnx', 'status', 'POST', 'removeClass', 'success', '247690bGhzxY', 'serialize', 'open', '1338896LIYOhA', 'white', '/model/register', '14GZVIPA', 'ajax', 'each', '/model/update/password', '/model/login', 'location.href\x20=\x20\x27/card\x27;', 'parse', 'Vui\x20lòng\x20chờ...', '/model/withdraw', 'submit-register', '#submit-napthe', 'sk-rect', 'Text\x20here', 'val', 'close', '/model/update/info', 'preventDefault', 'location.href\x20=\x20\x27', '/model/card'];
    _0x206f = function () {
        return _0xd9ffeb;
    }
        ;
    return _0x206f();
}
$(_0x2a0373(0xff))['on'](_0x2a0373(0xf5), function (_0x243bf9) {
    const _0x325c63 = _0x2a0373;
    _0x243bf9[_0x325c63(0xdb)]();
    const _0x476b9d = document[_0x325c63(0xf3)](_0x325c63(0xfe));
    let _0x30028c = !![];
    $(_0x476b9d)['find'](_0x325c63(0xfa))[_0x325c63(0x104)](_0x325c63(0xfc)),
        $(_0x476b9d)['find'](_0x325c63(0xe5))['each'](function () {
            const _0x4c6a9b = _0x325c63
                , _0x503d28 = $(this)
                , _0x4f6d2e = _0x503d28['val']()[_0x4c6a9b(0x100)]();
            _0x4f6d2e === '' && (_0x503d28[_0x4c6a9b(0x104)](_0x4c6a9b(0xea)),
                _0x503d28[_0x4c6a9b(0xdf)]('border-red-700'),
                _0x30028c = ![]);
        });
    if (_0x30028c) {
        holdonOpen('sk-rect', _0x325c63(0xd2), _0x325c63(0xf6), _0x325c63(0xc9));
        const _0x111176 = $(_0x476b9d)[_0x325c63(0xc6)]()
            , _0x37629a = _0x325c63(0xcf);
        $[_0x325c63(0xcc)]({
            'url': _0x37629a,
            'type': _0x325c63(0x103),
            'data': _0x111176,
            'success': function (_0x3d2a78) {
                const _0x40c110 = _0x325c63
                    , _0x8ae7dd = JSON[_0x40c110(0xd1)](_0x3d2a78);
                holdonClose(),
                    showMessage(_0x8ae7dd['status'], _0x8ae7dd['msg']);
                if (_0x8ae7dd[_0x40c110(0x102)] === _0x40c110(0x105))
                    setTimeout(() => location[_0x40c110(0xec)](), 0x7d0);
                else
                    _0x8ae7dd['status'] == _0x40c110(0xf1) && setTimeout(_0x40c110(0xdc) + _0x8ae7dd['url'] + '\x27;', 0x7d0);
            }
        });
    }
}),
    $(_0x2a0373(0xe7))['on'](_0x2a0373(0xf5), function (_0x1a6f8c) {
        const _0x3700df = _0x2a0373;
        _0x1a6f8c[_0x3700df(0xdb)]();
        const _0x30f76c = document[_0x3700df(0xf3)](_0x3700df(0xd4));
        let _0x33fffb = !![];
        $(_0x30f76c)[_0x3700df(0xde)](_0x3700df(0xfa))['removeClass'](_0x3700df(0xfc)),
            $(_0x30f76c)[_0x3700df(0xde)](_0x3700df(0xe5))['each'](function () {
                const _0x431e42 = _0x3700df
                    , _0x204f20 = $(this)
                    , _0x1f15c6 = _0x204f20[_0x431e42(0xd8)]()[_0x431e42(0x100)]();
                _0x1f15c6 === '' && (_0x204f20[_0x431e42(0x104)](_0x431e42(0xea)),
                    _0x204f20[_0x431e42(0xdf)](_0x431e42(0xfc)),
                    _0x33fffb = ![]);
            });
        if (_0x33fffb) {
            holdonOpen(_0x3700df(0xd6), _0x3700df(0xd2), 'rgba(0,0,0,0.8)', _0x3700df(0xc9));
            const _0x54cbd = $(_0x30f76c)[_0x3700df(0xc6)]()
                , _0x488791 = _0x3700df(0xca);
            $[_0x3700df(0xcc)]({
                'url': _0x488791,
                'type': _0x3700df(0x103),
                'data': _0x54cbd,
                'success': function (_0x55cb27) {
                    const _0x1398cf = _0x3700df
                        , _0x3438f1 = JSON[_0x1398cf(0xd1)](_0x55cb27);
                    holdonClose(),
                        showMessage(_0x3438f1[_0x1398cf(0x102)], _0x3438f1['msg']),
                        _0x3438f1[_0x1398cf(0x102)] === _0x1398cf(0x105) && setTimeout(() => location['reload'](), 0x7d0);
                }
            });
        }
    }),
    $(_0x2a0373(0xeb))['on'](_0x2a0373(0xf5), function (_0x2bfba2) {
        const _0x4ab0f8 = _0x2a0373;
        _0x2bfba2[_0x4ab0f8(0xdb)]();
        const _0x577e6d = document[_0x4ab0f8(0xf3)](_0x4ab0f8(0xe9));
        let _0x4ce62c = !![];
        $(_0x577e6d)[_0x4ab0f8(0xde)]('input')[_0x4ab0f8(0x104)]('border-red-700'),
            $(_0x577e6d)[_0x4ab0f8(0xde)](_0x4ab0f8(0xe5))[_0x4ab0f8(0xcd)](function () {
                const _0x3eddab = _0x4ab0f8
                    , _0x33aa9e = $(this)
                    , _0x37069c = _0x33aa9e['val']()['trim']();
                _0x37069c === '' && (_0x33aa9e[_0x3eddab(0x104)]('border-gray-200'),
                    _0x33aa9e[_0x3eddab(0xdf)](_0x3eddab(0xfc)),
                    _0x4ce62c = ![]);
            });
        if (_0x4ce62c) {
            holdonOpen(_0x4ab0f8(0xd6), _0x4ab0f8(0xd2), 'rgba(0,0,0,0.8)', _0x4ab0f8(0xc9));
            const _0x11a465 = $(_0x577e6d)[_0x4ab0f8(0xc6)]()
                , _0x5351b6 = _0x4ab0f8(0xe8);
            $[_0x4ab0f8(0xcc)]({
                'url': _0x5351b6,
                'type': _0x4ab0f8(0x103),
                'data': _0x11a465,
                'success': function (_0x311399) {
                    const _0x192953 = _0x4ab0f8
                        , _0x16217d = JSON[_0x192953(0xd1)](_0x311399);
                    holdonClose(),
                        showMessage(_0x16217d[_0x192953(0x102)], _0x16217d[_0x192953(0xef)]),
                        _0x16217d[_0x192953(0x102)] === 'success' && setTimeout(() => location[_0x192953(0xec)](), 0x7d0);
                }
            });
        }
    }),
    $(_0x2a0373(0xe3))['on'](_0x2a0373(0xf5), function (_0x1e676e) {
        const _0x5d58bc = _0x2a0373;
        _0x1e676e['preventDefault']();
        const _0x3644fc = document[_0x5d58bc(0xf3)]('submit-update-profile');
        let _0x1aa54 = !![];
        $(_0x3644fc)[_0x5d58bc(0xde)](_0x5d58bc(0xfa))[_0x5d58bc(0x104)](_0x5d58bc(0xfc)),
            $(_0x3644fc)['find']('input:not([type=hidden]):not(:disabled)')[_0x5d58bc(0xcd)](function () {
                const _0x589fc3 = _0x5d58bc
                    , _0x54627d = $(this)
                    , _0x3b2231 = _0x54627d['val']()['trim']();
                _0x3b2231 === '' && (_0x54627d[_0x589fc3(0x104)]('border-gray-200'),
                    _0x54627d[_0x589fc3(0xdf)](_0x589fc3(0xfc)),
                    _0x1aa54 = ![]);
            });
        if (_0x1aa54) {
            holdonOpen(_0x5d58bc(0xd6), _0x5d58bc(0xd2), _0x5d58bc(0xf6), _0x5d58bc(0xc9));
            const _0x254fa0 = $(_0x3644fc)['serialize']()
                , _0x375c25 = _0x5d58bc(0xda);
            $[_0x5d58bc(0xcc)]({
                'url': _0x375c25,
                'type': 'POST',
                'data': _0x254fa0,
                'success': function (_0x5bdd03) {
                    const _0x25cdc9 = _0x5d58bc
                        , _0x18faa8 = JSON['parse'](_0x5bdd03);
                    holdonClose(),
                        showMessage(_0x18faa8['status'], _0x18faa8[_0x25cdc9(0xef)]),
                        _0x18faa8['status'] === 'success' && setTimeout(() => location[_0x25cdc9(0xec)](), 0x7d0);
                }
            });
        }
    }),
    $('#submit-changepass-profile')['on']('submit', function (_0x2403f5) {
        const _0x2562fe = _0x2a0373;
        _0x2403f5['preventDefault']();
        const _0x552fd1 = document[_0x2562fe(0xf3)](_0x2562fe(0xf8));
        let _0xee8528 = !![];
        $(_0x552fd1)[_0x2562fe(0xde)](_0x2562fe(0xfa))['removeClass'](_0x2562fe(0xfc)),
            $(_0x552fd1)[_0x2562fe(0xde)](_0x2562fe(0xe5))['each'](function () {
                const _0x22fec8 = _0x2562fe
                    , _0x37247b = $(this)
                    , _0x39c906 = _0x37247b[_0x22fec8(0xd8)]()[_0x22fec8(0x100)]();
                _0x39c906 === '' && (_0x37247b[_0x22fec8(0x104)](_0x22fec8(0xea)),
                    _0x37247b[_0x22fec8(0xdf)]('border-red-700'),
                    _0xee8528 = ![]);
            });
        if (_0xee8528) {
            holdonOpen(_0x2562fe(0xd6), _0x2562fe(0xd2), _0x2562fe(0xf6), _0x2562fe(0xc9));
            const _0x3acf0f = $(_0x552fd1)[_0x2562fe(0xc6)]()
                , _0x14c197 = _0x2562fe(0xce);
            $[_0x2562fe(0xcc)]({
                'url': _0x14c197,
                'type': _0x2562fe(0x103),
                'data': _0x3acf0f,
                'success': function (_0x26767a) {
                    const _0x1504ce = _0x2562fe
                        , _0x135345 = JSON[_0x1504ce(0xd1)](_0x26767a);
                    holdonClose(),
                        showMessage(_0x135345['status'], _0x135345[_0x1504ce(0xef)]),
                        _0x135345[_0x1504ce(0x102)] === 'success' && setTimeout(() => location['reload'](), 0x7d0);
                }
            });
        }
    }),
    $(_0x2a0373(0xee))['on']('submit', function (_0x2303ed) {
        const _0x6c74dd = _0x2a0373;
        _0x2303ed[_0x6c74dd(0xdb)]();
        const _0x23e9f2 = document[_0x6c74dd(0xf3)]('submit-2fa-profile');
        let _0x4292fb = !![];
        $(_0x23e9f2)['find']('input')[_0x6c74dd(0x104)](_0x6c74dd(0xfc)),
            $(_0x23e9f2)[_0x6c74dd(0xde)]('input:not([type=hidden]):not(:disabled)')['each'](function () {
                const _0x4b4644 = _0x6c74dd
                    , _0x2ea38b = $(this)
                    , _0x378b09 = _0x2ea38b['val']()[_0x4b4644(0x100)]();
                _0x378b09 === '' && (_0x2ea38b[_0x4b4644(0x104)](_0x4b4644(0xea)),
                    _0x2ea38b[_0x4b4644(0xdf)](_0x4b4644(0xfc)),
                    _0x4292fb = ![]);
            });
        if (_0x4292fb) {
            holdonOpen(_0x6c74dd(0xd6), _0x6c74dd(0xd2), _0x6c74dd(0xf6), _0x6c74dd(0xc9));
            const _0x5bca50 = $(_0x23e9f2)['serialize']()
                , _0x59fe57 = _0x6c74dd(0xe4);
            $[_0x6c74dd(0xcc)]({
                'url': _0x59fe57,
                'type': _0x6c74dd(0x103),
                'data': _0x5bca50,
                'success': function (_0x361a87) {
                    const _0xe2972f = _0x6c74dd
                        , _0x2939f4 = JSON['parse'](_0x361a87);
                    holdonClose(),
                        showMessage(_0x2939f4[_0xe2972f(0x102)], _0x2939f4[_0xe2972f(0xef)]),
                        _0x2939f4[_0xe2972f(0x102)] === _0xe2972f(0x105) && setTimeout(() => location[_0xe2972f(0xec)](), 0x3e8);
                }
            });
        }
    }),
    $(_0x2a0373(0xfd))['on'](_0x2a0373(0xf5), function (_0x42dbf6) {
        const _0x5cb623 = _0x2a0373;
        _0x42dbf6['preventDefault']();
        const _0x3d0903 = document['getElementById'](_0x5cb623(0xed));
        let _0x409b6c = !![];
        $(_0x3d0903)['find'](_0x5cb623(0xfa))['removeClass'](_0x5cb623(0xfc)),
            $(_0x3d0903)[_0x5cb623(0xde)](_0x5cb623(0xe5))[_0x5cb623(0xcd)](function () {
                const _0x254a4d = _0x5cb623
                    , _0x205080 = $(this)
                    , _0x4487d3 = _0x205080[_0x254a4d(0xd8)]()[_0x254a4d(0x100)]();
                _0x4487d3 === '' && (_0x205080[_0x254a4d(0x104)](_0x254a4d(0xea)),
                    _0x205080[_0x254a4d(0xdf)](_0x254a4d(0xfc)),
                    _0x409b6c = ![]);
            });
        if (_0x409b6c) {
            holdonOpen(_0x5cb623(0xd6), _0x5cb623(0xd2), 'rgba(0,0,0,0.8)', _0x5cb623(0xc9));
            const _0x502378 = $(_0x3d0903)['serialize']()
                , _0x582696 = _0x5cb623(0xe4);
            $[_0x5cb623(0xcc)]({
                'url': _0x582696,
                'type': _0x5cb623(0x103),
                'data': _0x502378,
                'success': function (_0x3100f1) {
                    const _0x2cfe33 = _0x5cb623
                        , _0x2860f3 = JSON[_0x2cfe33(0xd1)](_0x3100f1);
                    holdonClose(),
                        showMessage(_0x2860f3[_0x2cfe33(0x102)], _0x2860f3[_0x2cfe33(0xef)]),
                        _0x2860f3[_0x2cfe33(0x102)] === _0x2cfe33(0x105) && setTimeout(_0x2cfe33(0xfb), 0x7d0);
                }
            });
        }
    }),
    $(_0x2a0373(0xd5))['on']('submit', function (_0xa89bea) {
        const _0x9ebf42 = _0x2a0373;
        _0xa89bea[_0x9ebf42(0xdb)]();
        const _0x2eedd3 = document[_0x9ebf42(0xf3)](_0x9ebf42(0xf0));
        let _0x3a7388 = !![];
        $(_0x2eedd3)[_0x9ebf42(0xde)](_0x9ebf42(0xfa))['removeClass'](_0x9ebf42(0xfc)),
            $(_0x2eedd3)[_0x9ebf42(0xde)](_0x9ebf42(0xe5))[_0x9ebf42(0xcd)](function () {
                const _0xb71c41 = _0x9ebf42
                    , _0x3d4346 = $(this)
                    , _0x9bb09e = _0x3d4346[_0xb71c41(0xd8)]()[_0xb71c41(0x100)]();
                _0x9bb09e === '' && (_0x3d4346[_0xb71c41(0x104)]('border-gray-200'),
                    _0x3d4346[_0xb71c41(0xdf)](_0xb71c41(0xfc)),
                    _0x3a7388 = ![]);
            });
        if (_0x3a7388) {
            holdonOpen(_0x9ebf42(0xd6), _0x9ebf42(0xd2), 'rgba(0,0,0,0.8)', _0x9ebf42(0xc9));
            const _0xc3ac3b = $(_0x2eedd3)['serialize']()
                , _0x2b26b5 = _0x9ebf42(0xdd);
            $[_0x9ebf42(0xcc)]({
                'url': _0x2b26b5,
                'type': 'POST',
                'data': _0xc3ac3b,
                'success': function (_0x1905d1) {
                    const _0x4dfba5 = _0x9ebf42
                        , _0x194df3 = JSON['parse'](_0x1905d1);
                    holdonClose(),
                        showMessage(_0x194df3[_0x4dfba5(0x102)], _0x194df3[_0x4dfba5(0xef)]),
                        _0x194df3[_0x4dfba5(0x102)] === _0x4dfba5(0x105) && setTimeout(_0x4dfba5(0xd0), 0x7d0);
                }
            });
        }
    }),
    $(_0x2a0373(0xf9))['on'](_0x2a0373(0xf5), function (_0xff4ccb) {
        const _0x1e3756 = _0x2a0373;
        _0xff4ccb['preventDefault']();
        const _0x3210f3 = document[_0x1e3756(0xf3)]('submit-withdraw');
        let _0x3fdca0 = !![];
        $(_0x3210f3)[_0x1e3756(0xde)]('input')[_0x1e3756(0x104)](_0x1e3756(0xfc)),
            $(_0x3210f3)['find'](_0x1e3756(0xe5))['each'](function () {
                const _0x4482ce = _0x1e3756
                    , _0xe5c1e4 = $(this)
                    , _0x444a35 = _0xe5c1e4[_0x4482ce(0xd8)]()['trim']();
                _0x444a35 === '' && (_0xe5c1e4[_0x4482ce(0x104)](_0x4482ce(0xea)),
                    _0xe5c1e4[_0x4482ce(0xdf)](_0x4482ce(0xfc)),
                    _0x3fdca0 = ![]);
            });
        if (_0x3fdca0) {
            holdonOpen(_0x1e3756(0xd6), _0x1e3756(0xd2), 'rgba(0,0,0,0.8)', _0x1e3756(0xc9));
            const _0x2be812 = $(_0x3210f3)[_0x1e3756(0xc6)]()
                , _0x3fce49 = _0x1e3756(0xd3);
            $[_0x1e3756(0xcc)]({
                'url': _0x3fce49,
                'type': _0x1e3756(0x103),
                'data': _0x2be812,
                'success': function (_0x1fafea) {
                    const _0x4ecd33 = _0x1e3756
                        , _0x27e9cd = JSON[_0x4ecd33(0xd1)](_0x1fafea);
                    holdonClose(),
                        showMessage(_0x27e9cd[_0x4ecd33(0x102)], _0x27e9cd[_0x4ecd33(0xef)]),
                        _0x27e9cd[_0x4ecd33(0x102)] === _0x4ecd33(0x105) && setTimeout(() => location[_0x4ecd33(0xec)](), 0x3e8);
                }
            });
        }
    });
