import{v as Ne,m as cn,n as Qt,i as dt,ai as pn,aj as Ea,ak as En,C as Qe,at as At,B as hn,Q as ir,g as ht,o as Ze,w as Ye,bg as Tt,bq as ar,aZ as rr,a$ as xa,ar as Jt,a7 as or,V as pt,p as si,r as Ma,P as li,fU as Rt,b as it,L as $t,am as Ft,aK as Pt,b0 as fn,aQ as bn,f$ as sr,fe as Dt,h as Ut,aS as Cn,aD as ln,aR as Lt,k as gt,aU as ci,f9 as lr,c as $e,E as cr,a3 as mt,be as fr,bo as wn,bi as Zt,bj as jt,bh as dn,a5 as kt,D as An,cG as dr,aT as ur,z as un,aC as Yn,au as Kt,bV as fi,bB as pr,bC as hr,A as tn,eR as mr,dG as _r,eS as gr,dH as vr,bD as Sr,bE as Er,O as xr,bF as Mr,bG as Tr,bH as Ar,bI as Rr,S as br,bJ as Cr,bK as Pr,bl as Lr,bs as Ur,bt as Dr,a1 as In,a2 as gn,bu as wr,ay as Wt,bv as Ir,aF as Nr,ap as Zn,bw as yr,aq as Qn,aE as Fr,bx as Or,by as Br,aX as Gr,M as Be,eK as Hr,eL as Vr,aw as xn,ax as Wr,az as on,aP as Nt,ao as kr,c9 as Ta,c8 as Aa,c7 as Ra,c3 as Rn,bZ as ba,b_ as Ca,e2 as Pa,bf as La,b$ as zr,c0 as Xr,c1 as Yr,c2 as qr,a4 as Ua,c4 as Kr,c5 as $r,c6 as Zr,ca as Nn,cb as yn,cc as Fn,cd as On,ce as di,cf as ui,cg as pi,ch as hi,ci as mi,cj as _i,ck as gi,cl as vi,cm as Si,J as Ei,cn as xi,co as Mi,cp as Ti,cq as Ai,cr as Ri,cs as bi,ct as Ci,cu as Pi,cv as Li,cw as Ui,cx as Di,cy as wi,cz as Ii,cA as Ni,cB as yi,cC as Fi,f6 as Oi,f7 as Bi,cD as Gi,cE as Hi,H as Vi,cF as Wi,bR as Qr,bS as Jr,bT as jr,bU as eo,bW as to,bX as no,bY as io,bL as ao,bM as ki,bN as ro,N as Mn,bk as oo,bO as zi,bP as Xi,bQ as Yi,aO as Da,g0 as so,ad as lo,ag as co,g1 as wa,g2 as qn,aH as Ia,d as Na,l as fo,dQ as ya,bd as Fa,bc as Oa,bb as Ba,ba as Ga,b9 as Ha,b8 as Va,bA as qi,bz as Wa,e as Bn,f as Gn,cH as uo,cI as po,e8 as Ki,g3 as ut,eu as ho,dS as mo,g4 as _o,aL as go,aM as vo,aN as So,al as Eo,c$ as xo,c_ as Mo,cZ as To,j as Ao,_ as $i,b2 as Ro,eg as bo,aV as Co,T as Po}from"./three.core.DgJs29Hm.js";import{dv as Pd,dy as Ld,bm as Ud,b3 as Dd,t as wd,e4 as Id,G as Nd,b6 as yd,eb as Fd,fb as Od,bp as Bd,fB as Gd,fE as Hd}from"./three.core.DgJs29Hm.js";function ka(){let e=null,n=!1,t=null,i=null;function l(r,c){t(r,c),i=e.requestAnimationFrame(l)}return{start:function(){n!==!0&&t!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function Lo(e){const n=new WeakMap;function t(h,C){const g=h.array,A=h.usage,M=g.byteLength,p=e.createBuffer();e.bindBuffer(C,p),e.bufferData(C,g,A),h.onUploadCallback();let _;if(g instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)_=e.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(g instanceof Int16Array)_=e.SHORT;else if(g instanceof Uint32Array)_=e.UNSIGNED_INT;else if(g instanceof Int32Array)_=e.INT;else if(g instanceof Int8Array)_=e.BYTE;else if(g instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:p,type:_,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:M}}function i(h,C,g){const A=C.array,M=C.updateRanges;if(e.bindBuffer(g,h),M.length===0)e.bufferSubData(g,0,A);else{M.sort((_,E)=>_.start-E.start);let p=0;for(let _=1;_<M.length;_++){const E=M[p],D=M[_];D.start<=E.start+E.count+1?E.count=Math.max(E.count,D.start+D.count-E.start):(++p,M[p]=D)}M.length=p+1;for(let _=0,E=M.length;_<E;_++){const D=M[_];e.bufferSubData(g,D.start*A.BYTES_PER_ELEMENT,A,D.start,D.count)}C.clearUpdateRanges()}C.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function r(h){h.isInterleavedBufferAttribute&&(h=h.data);const C=n.get(h);C&&(e.deleteBuffer(C.buffer),n.delete(h))}function c(h,C){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const A=n.get(h);(!A||A.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=n.get(h);if(g===void 0)n.set(h,t(h,C));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(g.buffer,h,C),g.version=h.version}}return{get:l,remove:r,update:c}}var Uo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Do=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Io=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,No=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fo=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Oo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bo=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Go=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ho=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wo=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ko=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zo=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xo=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Yo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qo=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ko=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$o=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jo=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,es=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ts=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ns=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,is=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,as=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,os="gl_FragColor = linearToOutputTexel( gl_FragColor );",ss=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ls=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,cs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fs=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ds=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,us=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ps=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ms=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_s=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gs=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ss=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Es=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xs=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ms=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ts=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,As=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bs=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cs=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ps=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ls=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Us=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ds=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ws=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Is=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ns=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ys=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fs=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Os=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gs=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hs=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vs=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ws=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ks=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xs=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ys=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qs=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ks=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$s=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zs=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Js=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,js=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,el=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,il=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,al=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ol=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ll=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dl=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ul=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hl=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ml=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_l=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vl=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,El=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ml=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tl=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Al=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Pl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ll=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ul=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wl=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Il=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fl=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ol=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bl=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vl=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wl=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kl=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zl=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xl=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yl=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ql=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Kl=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$l=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zl=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ql=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jl=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jl=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ec=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tc=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nc=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ic=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ac=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rc=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oc=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sc=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lc=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ue={alphahash_fragment:Uo,alphahash_pars_fragment:Do,alphamap_fragment:wo,alphamap_pars_fragment:Io,alphatest_fragment:No,alphatest_pars_fragment:yo,aomap_fragment:Fo,aomap_pars_fragment:Oo,batching_pars_vertex:Bo,batching_vertex:Go,begin_vertex:Ho,beginnormal_vertex:Vo,bsdfs:Wo,iridescence_fragment:ko,bumpmap_pars_fragment:zo,clipping_planes_fragment:Xo,clipping_planes_pars_fragment:Yo,clipping_planes_pars_vertex:qo,clipping_planes_vertex:Ko,color_fragment:$o,color_pars_fragment:Zo,color_pars_vertex:Qo,color_vertex:Jo,common:jo,cube_uv_reflection_fragment:es,defaultnormal_vertex:ts,displacementmap_pars_vertex:ns,displacementmap_vertex:is,emissivemap_fragment:as,emissivemap_pars_fragment:rs,colorspace_fragment:os,colorspace_pars_fragment:ss,envmap_fragment:ls,envmap_common_pars_fragment:cs,envmap_pars_fragment:fs,envmap_pars_vertex:ds,envmap_physical_pars_fragment:Ms,envmap_vertex:us,fog_vertex:ps,fog_pars_vertex:hs,fog_fragment:ms,fog_pars_fragment:_s,gradientmap_pars_fragment:gs,lightmap_pars_fragment:vs,lights_lambert_fragment:Ss,lights_lambert_pars_fragment:Es,lights_pars_begin:xs,lights_toon_fragment:Ts,lights_toon_pars_fragment:As,lights_phong_fragment:Rs,lights_phong_pars_fragment:bs,lights_physical_fragment:Cs,lights_physical_pars_fragment:Ps,lights_fragment_begin:Ls,lights_fragment_maps:Us,lights_fragment_end:Ds,logdepthbuf_fragment:ws,logdepthbuf_pars_fragment:Is,logdepthbuf_pars_vertex:Ns,logdepthbuf_vertex:ys,map_fragment:Fs,map_pars_fragment:Os,map_particle_fragment:Bs,map_particle_pars_fragment:Gs,metalnessmap_fragment:Hs,metalnessmap_pars_fragment:Vs,morphinstance_vertex:Ws,morphcolor_vertex:ks,morphnormal_vertex:zs,morphtarget_pars_vertex:Xs,morphtarget_vertex:Ys,normal_fragment_begin:qs,normal_fragment_maps:Ks,normal_pars_fragment:$s,normal_pars_vertex:Zs,normal_vertex:Qs,normalmap_pars_fragment:Js,clearcoat_normal_fragment_begin:js,clearcoat_normal_fragment_maps:el,clearcoat_pars_fragment:tl,iridescence_pars_fragment:nl,opaque_fragment:il,packing:al,premultiplied_alpha_fragment:rl,project_vertex:ol,dithering_fragment:sl,dithering_pars_fragment:ll,roughnessmap_fragment:cl,roughnessmap_pars_fragment:fl,shadowmap_pars_fragment:dl,shadowmap_pars_vertex:ul,shadowmap_vertex:pl,shadowmask_pars_fragment:hl,skinbase_vertex:ml,skinning_pars_vertex:_l,skinning_vertex:gl,skinnormal_vertex:vl,specularmap_fragment:Sl,specularmap_pars_fragment:El,tonemapping_fragment:xl,tonemapping_pars_fragment:Ml,transmission_fragment:Tl,transmission_pars_fragment:Al,uv_pars_fragment:Rl,uv_pars_vertex:bl,uv_vertex:Cl,worldpos_vertex:Pl,background_vert:Ll,background_frag:Ul,backgroundCube_vert:Dl,backgroundCube_frag:wl,cube_vert:Il,cube_frag:Nl,depth_vert:yl,depth_frag:Fl,distance_vert:Ol,distance_frag:Bl,equirect_vert:Gl,equirect_frag:Hl,linedashed_vert:Vl,linedashed_frag:Wl,meshbasic_vert:kl,meshbasic_frag:zl,meshlambert_vert:Xl,meshlambert_frag:Yl,meshmatcap_vert:ql,meshmatcap_frag:Kl,meshnormal_vert:$l,meshnormal_frag:Zl,meshphong_vert:Ql,meshphong_frag:Jl,meshphysical_vert:jl,meshphysical_frag:ec,meshtoon_vert:tc,meshtoon_frag:nc,points_vert:ic,points_frag:ac,shadow_vert:rc,shadow_frag:oc,sprite_vert:sc,sprite_frag:lc},re={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Mt={basic:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:ut([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:ut([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:ut([re.points,re.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:ut([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:ut([re.common,re.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:ut([re.sprite,re.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:ut([re.common,re.displacementmap,{referencePosition:{value:new Ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:ut([re.lights,re.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Mt.physical={uniforms:ut([Mt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const vn={r:0,b:0,g:0},Gt=new Ia,cc=new Jt;function fc(e,n,t,i,l,r){const c=new Qe(0);let h=l===!0?0:1,C,g,A=null,M=0,p=null;function _(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const T=v.backgroundBlurriness>0;b=n.get(b,T)}return b}function E(v){let b=!1;const T=_(v);T===null?f(c,h):T&&T.isColor&&(f(T,1),b=!0);const F=e.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function D(v,b){const T=_(b);T&&(T.isCubeTexture||T.mapping===Cn)?(g===void 0&&(g=new dt(new hn(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:qn(Mt.backgroundCube.uniforms),vertexShader:Mt.backgroundCube.vertexShader,fragmentShader:Mt.backgroundCube.fragmentShader,side:ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(F,U,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(g)),Gt.copy(b.backgroundRotation),Gt.x*=-1,Gt.y*=-1,Gt.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Gt.y*=-1,Gt.z*=-1),g.material.uniforms.envMap.value=T,g.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(cc.makeRotationFromEuler(Gt)),g.material.toneMapped=it.getTransfer(T.colorSpace)!==$e,(A!==T||M!==T.version||p!==e.toneMapping)&&(g.material.needsUpdate=!0,A=T,M=T.version,p=e.toneMapping),g.layers.enableAll(),v.unshift(g,g.geometry,g.material,0,0,null)):T&&T.isTexture&&(C===void 0&&(C=new dt(new La(2,2),new Dt({name:"BackgroundMaterial",uniforms:qn(Mt.background.uniforms),vertexShader:Mt.background.vertexShader,fragmentShader:Mt.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),C.geometry.deleteAttribute("normal"),Object.defineProperty(C.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(C)),C.material.uniforms.t2D.value=T,C.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,C.material.toneMapped=it.getTransfer(T.colorSpace)!==$e,T.matrixAutoUpdate===!0&&T.updateMatrix(),C.material.uniforms.uvTransform.value.copy(T.matrix),(A!==T||M!==T.version||p!==e.toneMapping)&&(C.material.needsUpdate=!0,A=T,M=T.version,p=e.toneMapping),C.layers.enableAll(),v.unshift(C,C.geometry,C.material,0,0,null))}function f(v,b){v.getRGB(vn,wa(e)),t.buffers.color.setClear(vn.r,vn.g,vn.b,b,r)}function o(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),C!==void 0&&(C.geometry.dispose(),C.material.dispose(),C=void 0)}return{getClearColor:function(){return c},setClearColor:function(v,b=1){c.set(v),h=b,f(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,f(c,h)},render:E,addToRenderList:D,dispose:o}}function dc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=p(null);let r=l,c=!1;function h(L,V,z,k,Y){let B=!1;const O=M(L,k,z,V);r!==O&&(r=O,g(r.object)),B=_(L,k,z,Y),B&&E(L,k,z,Y),Y!==null&&n.update(Y,e.ELEMENT_ARRAY_BUFFER),(B||c)&&(c=!1,T(L,V,z,k),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Y).buffer))}function C(){return e.createVertexArray()}function g(L){return e.bindVertexArray(L)}function A(L){return e.deleteVertexArray(L)}function M(L,V,z,k){const Y=k.wireframe===!0;let B=i[V.id];B===void 0&&(B={},i[V.id]=B);const O=L.isInstancedMesh===!0?L.id:0;let ie=B[O];ie===void 0&&(ie={},B[O]=ie);let ae=ie[z.id];ae===void 0&&(ae={},ie[z.id]=ae);let Me=ae[Y];return Me===void 0&&(Me=p(C()),ae[Y]=Me),Me}function p(L){const V=[],z=[],k=[];for(let Y=0;Y<t;Y++)V[Y]=0,z[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:k,object:L,attributes:{},index:null}}function _(L,V,z,k){const Y=r.attributes,B=V.attributes;let O=0;const ie=z.getAttributes();for(const ae in ie)if(ie[ae].location>=0){const Ae=Y[ae];let he=B[ae];if(he===void 0&&(ae==="instanceMatrix"&&L.instanceMatrix&&(he=L.instanceMatrix),ae==="instanceColor"&&L.instanceColor&&(he=L.instanceColor)),Ae===void 0||Ae.attribute!==he||he&&Ae.data!==he.data)return!0;O++}return r.attributesNum!==O||r.index!==k}function E(L,V,z,k){const Y={},B=V.attributes;let O=0;const ie=z.getAttributes();for(const ae in ie)if(ie[ae].location>=0){let Ae=B[ae];Ae===void 0&&(ae==="instanceMatrix"&&L.instanceMatrix&&(Ae=L.instanceMatrix),ae==="instanceColor"&&L.instanceColor&&(Ae=L.instanceColor));const he={};he.attribute=Ae,Ae&&Ae.data&&(he.data=Ae.data),Y[ae]=he,O++}r.attributes=Y,r.attributesNum=O,r.index=k}function D(){const L=r.newAttributes;for(let V=0,z=L.length;V<z;V++)L[V]=0}function f(L){o(L,0)}function o(L,V){const z=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;z[L]=1,k[L]===0&&(e.enableVertexAttribArray(L),k[L]=1),Y[L]!==V&&(e.vertexAttribDivisor(L,V),Y[L]=V)}function v(){const L=r.newAttributes,V=r.enabledAttributes;for(let z=0,k=V.length;z<k;z++)V[z]!==L[z]&&(e.disableVertexAttribArray(z),V[z]=0)}function b(L,V,z,k,Y,B,O){O===!0?e.vertexAttribIPointer(L,V,z,Y,B):e.vertexAttribPointer(L,V,z,k,Y,B)}function T(L,V,z,k){D();const Y=k.attributes,B=z.getAttributes(),O=V.defaultAttributeValues;for(const ie in B){const ae=B[ie];if(ae.location>=0){let Me=Y[ie];if(Me===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),Me!==void 0){const Ae=Me.normalized,he=Me.itemSize,ye=n.get(Me);if(ye===void 0)continue;const Je=ye.buffer,je=ye.type,X=ye.bytesPerElement,j=je===e.INT||je===e.UNSIGNED_INT||Me.gpuType===Ua;if(Me.isInterleavedBufferAttribute){const ne=Me.data,Le=ne.stride,Te=Me.offset;if(ne.isInstancedInterleavedBuffer){for(let be=0;be<ae.locationSize;be++)o(ae.location+be,ne.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<ae.locationSize;be++)f(ae.location+be);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let be=0;be<ae.locationSize;be++)b(ae.location+be,he/ae.locationSize,je,Ae,Le*X,(Te+he/ae.locationSize*be)*X,j)}else{if(Me.isInstancedBufferAttribute){for(let ne=0;ne<ae.locationSize;ne++)o(ae.location+ne,Me.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let ne=0;ne<ae.locationSize;ne++)f(ae.location+ne);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let ne=0;ne<ae.locationSize;ne++)b(ae.location+ne,he/ae.locationSize,je,Ae,he*X,he/ae.locationSize*ne*X,j)}}else if(O!==void 0){const Ae=O[ie];if(Ae!==void 0)switch(Ae.length){case 2:e.vertexAttrib2fv(ae.location,Ae);break;case 3:e.vertexAttrib3fv(ae.location,Ae);break;case 4:e.vertexAttrib4fv(ae.location,Ae);break;default:e.vertexAttrib1fv(ae.location,Ae)}}}}v()}function F(){m();for(const L in i){const V=i[L];for(const z in V){const k=V[z];for(const Y in k){const B=k[Y];for(const O in B)A(B[O].object),delete B[O];delete k[Y]}}delete i[L]}}function U(L){if(i[L.id]===void 0)return;const V=i[L.id];for(const z in V){const k=V[z];for(const Y in k){const B=k[Y];for(const O in B)A(B[O].object),delete B[O];delete k[Y]}}delete i[L.id]}function N(L){for(const V in i){const z=i[V];for(const k in z){const Y=z[k];if(Y[L.id]===void 0)continue;const B=Y[L.id];for(const O in B)A(B[O].object),delete B[O];delete Y[L.id]}}}function d(L){for(const V in i){const z=i[V],k=L.isInstancedMesh===!0?L.id:0,Y=z[k];if(Y!==void 0){for(const B in Y){const O=Y[B];for(const ie in O)A(O[ie].object),delete O[ie];delete Y[B]}delete z[k],Object.keys(z).length===0&&delete i[V]}}}function m(){$(),c=!0,r!==l&&(r=l,g(r.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:m,resetDefaultState:$,dispose:F,releaseStatesOfGeometry:U,releaseStatesOfObject:d,releaseStatesOfProgram:N,initAttributes:D,enableAttribute:f,disableUnusedAttributes:v}}function uc(e,n,t){let i;function l(g){i=g}function r(g,A){e.drawArrays(i,g,A),t.update(A,i,1)}function c(g,A,M){M!==0&&(e.drawArraysInstanced(i,g,A,M),t.update(A,i,M))}function h(g,A,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,g,0,A,0,M);let _=0;for(let E=0;E<M;E++)_+=A[E];t.update(_,i,1)}function C(g,A,M,p){if(M===0)return;const _=n.get("WEBGL_multi_draw");if(_===null)for(let E=0;E<g.length;E++)c(g[E],A[E],p[E]);else{_.multiDrawArraysInstancedWEBGL(i,g,0,A,0,p,0,M);let E=0;for(let D=0;D<M;D++)E+=A[D]*p[D];t.update(E,i,1)}}this.setMode=l,this.render=r,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=C}function pc(e,n,t,i){let l;function r(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const N=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function c(N){return!(N!==Lt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(N){const d=N===Ft&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(N!==Tt&&i.convert(N)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Nt&&!d)}function C(N){if(N==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const A=C(g);A!==g&&(Ye("WebGLRenderer:",g,"not supported, using",A,"instead."),g=A);const M=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),E=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),F=e.getParameter(e.MAX_SAMPLES),U=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:C,textureFormatReadable:c,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:M,reversedDepthBuffer:p,maxTextures:_,maxVertexTextures:E,maxTextureSize:D,maxCubemapSize:f,maxAttributes:o,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:T,maxSamples:F,samples:U}}function hc(e){const n=this;let t=null,i=0,l=!1,r=!1;const c=new Gr,h=new Be,C={value:null,needsUpdate:!1};this.uniform=C,this.numPlanes=0,this.numIntersection=0,this.init=function(M,p){const _=M.length!==0||p||i!==0||l;return l=p,i=M.length,_},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(M,p){t=A(M,p,0)},this.setState=function(M,p,_){const E=M.clippingPlanes,D=M.clipIntersection,f=M.clipShadows,o=e.get(M);if(!l||E===null||E.length===0||r&&!f)r?A(null):g();else{const v=r?0:i,b=v*4;let T=o.clippingState||null;C.value=T,T=A(E,p,b,_);for(let F=0;F!==b;++F)T[F]=t[F];o.clippingState=T,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=v}};function g(){C.value!==t&&(C.value=t,C.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function A(M,p,_,E){const D=M!==null?M.length:0;let f=null;if(D!==0){if(f=C.value,E!==!0||f===null){const o=_+D*4,v=p.matrixWorldInverse;h.getNormalMatrix(v),(f===null||f.length<o)&&(f=new Float32Array(o));for(let b=0,T=_;b!==D;++b,T+=4)c.copy(M[b]).applyMatrix4(v,h),c.normal.toArray(f,T),f[T+3]=c.constant}C.value=f,C.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,f}}const yt=4,Zi=[.125,.215,.35,.446,.526,.582],Vt=20,mc=256,nn=new Ea,Qi=new Qe;let Hn=null,Vn=0,Wn=0,kn=!1;const _c=new Ne;class Ji{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(n,t=0,i=.1,l=100,r={}){const{size:c=256,position:h=_c}=r;Hn=this._renderer.getRenderTarget(),Vn=this._renderer.getActiveCubeFace(),Wn=this._renderer.getActiveMipmapLevel(),kn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const C=this._allocateTargets();return C.depthBuffer=!0,this._sceneToCubeUV(n,i,l,C,h),t>0&&this._blur(C,0,0,t),this._applyPMREM(C),this._cleanup(C),C}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ta(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ea(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodMeshes.length;n++)this._lodMeshes[n].geometry.dispose()}_cleanup(n){this._renderer.setRenderTarget(Hn,Vn,Wn),this._renderer.xr.enabled=kn,n.scissorTest=!1,Yt(n,0,0,n.width,n.height)}_fromTexture(n,t){n.mapping===cn||n.mapping===Qt?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Hn=this._renderer.getRenderTarget(),Vn=this._renderer.getActiveCubeFace(),Wn=this._renderer.getActiveMipmapLevel(),kn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(n,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:Ft,format:Lt,colorSpace:bn,depthBuffer:!1},l=ji(n,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ji(n,t,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=gc(r)),this._blurMaterial=Sc(r,n,t),this._ggxMaterial=vc(r,n,t)}return l}_compileMaterial(n){const t=new dt(new pn,n);this._renderer.compile(t,nn)}_sceneToCubeUV(n,t,i,l,r){const C=new En(90,1,t,i),g=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],M=this._renderer,p=M.autoClear,_=M.toneMapping;M.getClearColor(Qi),M.toneMapping=At,M.autoClear=!1,M.state.buffers.depth.getReversed()&&(M.setRenderTarget(l),M.clearDepth(),M.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new hn,new ir({name:"PMREM.Background",side:ht,depthWrite:!1,depthTest:!1})));const D=this._backgroundBox,f=D.material;let o=!1;const v=n.background;v?v.isColor&&(f.color.copy(v),n.background=null,o=!0):(f.color.copy(Qi),o=!0);for(let b=0;b<6;b++){const T=b%3;T===0?(C.up.set(0,g[b],0),C.position.set(r.x,r.y,r.z),C.lookAt(r.x+A[b],r.y,r.z)):T===1?(C.up.set(0,0,g[b]),C.position.set(r.x,r.y,r.z),C.lookAt(r.x,r.y+A[b],r.z)):(C.up.set(0,g[b],0),C.position.set(r.x,r.y,r.z),C.lookAt(r.x,r.y,r.z+A[b]));const F=this._cubeSize;Yt(l,T*F,b>2?F:0,F,F),M.setRenderTarget(l),o&&M.render(D,C),M.render(n,C)}M.toneMapping=_,M.autoClear=p,n.background=v}_textureToCubeUV(n,t){const i=this._renderer,l=n.mapping===cn||n.mapping===Qt;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ta()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ea());const r=l?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=r;const h=r.uniforms;h.envMap.value=n;const C=this._cubeSize;Yt(t,0,0,3*C,2*C),i.setRenderTarget(t),i.render(c,nn)}_applyPMREM(n){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const l=this._lodMeshes.length;for(let r=1;r<l;r++)this._applyGGXFilter(n,r-1,r);t.autoClear=i}_applyGGXFilter(n,t,i){const l=this._renderer,r=this._pingPongRenderTarget,c=this._ggxMaterial,h=this._lodMeshes[i];h.material=c;const C=c.uniforms,g=i/(this._lodMeshes.length-1),A=t/(this._lodMeshes.length-1),M=Math.sqrt(g*g-A*A),p=0+g*1.25,_=M*p,{_lodMax:E}=this,D=this._sizeLods[i],f=3*D*(i>E-yt?i-E+yt:0),o=4*(this._cubeSize-D);C.envMap.value=n.texture,C.roughness.value=_,C.mipInt.value=E-t,Yt(r,f,o,3*D,2*D),l.setRenderTarget(r),l.render(h,nn),C.envMap.value=r.texture,C.roughness.value=0,C.mipInt.value=E-i,Yt(n,f,o,3*D,2*D),l.setRenderTarget(n),l.render(h,nn)}_blur(n,t,i,l,r){const c=this._pingPongRenderTarget;this._halfBlur(n,c,t,i,l,"latitudinal",r),this._halfBlur(c,n,i,i,l,"longitudinal",r)}_halfBlur(n,t,i,l,r,c,h){const C=this._renderer,g=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&Ze("blur direction must be either latitudinal or longitudinal!");const A=3,M=this._lodMeshes[l];M.material=g;const p=g.uniforms,_=this._sizeLods[i]-1,E=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Vt-1),D=r/E,f=isFinite(r)?1+Math.floor(A*D):Vt;f>Vt&&Ye(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Vt}`);const o=[];let v=0;for(let N=0;N<Vt;++N){const d=N/D,m=Math.exp(-d*d/2);o.push(m),N===0?v+=m:N<f&&(v+=2*m)}for(let N=0;N<o.length;N++)o[N]=o[N]/v;p.envMap.value=n.texture,p.samples.value=f,p.weights.value=o,p.latitudinal.value=c==="latitudinal",h&&(p.poleAxis.value=h);const{_lodMax:b}=this;p.dTheta.value=E,p.mipInt.value=b-i;const T=this._sizeLods[l],F=3*T*(l>b-yt?l-b+yt:0),U=4*(this._cubeSize-T);Yt(t,F,U,3*T,2*T),C.setRenderTarget(t),C.render(M,nn)}}function gc(e){const n=[],t=[],i=[];let l=e;const r=e-yt+1+Zi.length;for(let c=0;c<r;c++){const h=Math.pow(2,l);n.push(h);let C=1/h;c>e-yt?C=Zi[c-e+yt-1]:c===0&&(C=0),t.push(C);const g=1/(h-2),A=-g,M=1+g,p=[A,A,M,A,M,M,A,A,M,M,A,M],_=6,E=6,D=3,f=2,o=1,v=new Float32Array(D*E*_),b=new Float32Array(f*E*_),T=new Float32Array(o*E*_);for(let U=0;U<_;U++){const N=U%3*2/3-1,d=U>2?0:-1,m=[N,d,0,N+2/3,d,0,N+2/3,d+1,0,N,d,0,N+2/3,d+1,0,N,d+1,0];v.set(m,D*E*U),b.set(p,f*E*U);const $=[U,U,U,U,U,U];T.set($,o*E*U)}const F=new pn;F.setAttribute("position",new ln(v,D)),F.setAttribute("uv",new ln(b,f)),F.setAttribute("faceIndex",new ln(T,o)),i.push(new dt(F,null)),l>yt&&l--}return{lodMeshes:i,sizeLods:n,sigmas:t}}function ji(e,n,t){const i=new Rt(e,n,t);return i.texture.mapping=Cn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yt(e,n,t,i,l){e.viewport.set(n,t,i,l),e.scissor.set(n,t,i,l)}function vc(e,n,t){return new Dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mc,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ut,depthTest:!1,depthWrite:!1})}function Sc(e,n,t){const i=new Float32Array(Vt),l=new Ne(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:Vt,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Pn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ut,depthTest:!1,depthWrite:!1})}function ea(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ut,depthTest:!1,depthWrite:!1})}function ta(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ut,depthTest:!1,depthWrite:!1})}function Pn(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class za extends Rt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new Na(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new hn(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ht,blending:Ut});r.uniforms.tEquirect.value=t;const c=new dt(l,r),h=t.minFilter;return t.minFilter===$t&&(t.minFilter=gt),new fo(1,10,this).update(n,c),t.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const r=n.getRenderTarget();for(let c=0;c<6;c++)n.setRenderTarget(this,c),n.clear(t,i,l);n.setRenderTarget(r)}}function Ec(e){let n=new WeakMap,t=new WeakMap,i=null;function l(p,_=!1){return p==null?null:_?c(p):r(p)}function r(p){if(p&&p.isTexture){const _=p.mapping;if(_===Bn||_===Gn)if(n.has(p)){const E=n.get(p).texture;return h(E,p.mapping)}else{const E=p.image;if(E&&E.height>0){const D=new za(E.height);return D.fromEquirectangularTexture(e,p),n.set(p,D),p.addEventListener("dispose",g),h(D.texture,p.mapping)}else return null}}return p}function c(p){if(p&&p.isTexture){const _=p.mapping,E=_===Bn||_===Gn,D=_===cn||_===Qt;if(E||D){let f=t.get(p);const o=f!==void 0?f.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==o)return i===null&&(i=new Ji(e)),f=E?i.fromEquirectangular(p,f):i.fromCubemap(p,f),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),f.texture;if(f!==void 0)return f.texture;{const v=p.image;return E&&v&&v.height>0||D&&v&&C(v)?(i===null&&(i=new Ji(e)),f=E?i.fromEquirectangular(p):i.fromCubemap(p),f.texture.pmremVersion=p.pmremVersion,t.set(p,f),p.addEventListener("dispose",A),f.texture):null}}}return p}function h(p,_){return _===Bn?p.mapping=cn:_===Gn&&(p.mapping=Qt),p}function C(p){let _=0;const E=6;for(let D=0;D<E;D++)p[D]!==void 0&&_++;return _===E}function g(p){const _=p.target;_.removeEventListener("dispose",g);const E=n.get(_);E!==void 0&&(n.delete(_),E.dispose())}function A(p){const _=p.target;_.removeEventListener("dispose",A);const E=t.get(_);E!==void 0&&(t.delete(_),E.dispose())}function M(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:M}}function xc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&Ma("WebGLRenderer: "+i+" extension not supported."),l}}}function Mc(e,n,t,i){const l={},r=new WeakMap;function c(M){const p=M.target;p.index!==null&&n.remove(p.index);for(const E in p.attributes)n.remove(p.attributes[E]);p.removeEventListener("dispose",c),delete l[p.id];const _=r.get(p);_&&(n.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function h(M,p){return l[p.id]===!0||(p.addEventListener("dispose",c),l[p.id]=!0,t.memory.geometries++),p}function C(M){const p=M.attributes;for(const _ in p)n.update(p[_],e.ARRAY_BUFFER)}function g(M){const p=[],_=M.index,E=M.attributes.position;let D=0;if(E===void 0)return;if(_!==null){const v=_.array;D=_.version;for(let b=0,T=v.length;b<T;b+=3){const F=v[b+0],U=v[b+1],N=v[b+2];p.push(F,U,U,N,N,F)}}else{const v=E.array;D=E.version;for(let b=0,T=v.length/3-1;b<T;b+=3){const F=b+0,U=b+1,N=b+2;p.push(F,U,U,N,N,F)}}const f=new(E.count>=65535?uo:po)(p,1);f.version=D;const o=r.get(M);o&&n.remove(o),r.set(M,f)}function A(M){const p=r.get(M);if(p){const _=M.index;_!==null&&p.version<_.version&&g(M)}else g(M);return r.get(M)}return{get:h,update:C,getWireframeAttribute:A}}function Tc(e,n,t){let i;function l(p){i=p}let r,c;function h(p){r=p.type,c=p.bytesPerElement}function C(p,_){e.drawElements(i,_,r,p*c),t.update(_,i,1)}function g(p,_,E){E!==0&&(e.drawElementsInstanced(i,_,r,p*c,E),t.update(_,i,E))}function A(p,_,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,r,p,0,E);let f=0;for(let o=0;o<E;o++)f+=_[o];t.update(f,i,1)}function M(p,_,E,D){if(E===0)return;const f=n.get("WEBGL_multi_draw");if(f===null)for(let o=0;o<p.length;o++)g(p[o]/c,_[o],D[o]);else{f.multiDrawElementsInstancedWEBGL(i,_,0,r,p,0,D,0,E);let o=0;for(let v=0;v<E;v++)o+=_[v]*D[v];t.update(o,i,1)}}this.setMode=l,this.setIndex=h,this.render=C,this.renderInstances=g,this.renderMultiDraw=A,this.renderMultiDrawInstances=M}function Ac(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,c,h){switch(t.calls++,c){case e.TRIANGLES:t.triangles+=h*(r/3);break;case e.LINES:t.lines+=h*(r/2);break;case e.LINE_STRIP:t.lines+=h*(r-1);break;case e.LINE_LOOP:t.lines+=h*r;break;case e.POINTS:t.points+=h*r;break;default:Ze("WebGLInfo: Unknown draw mode:",c);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function Rc(e,n,t){const i=new WeakMap,l=new pt;function r(c,h,C){const g=c.morphTargetInfluences,A=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,M=A!==void 0?A.length:0;let p=i.get(h);if(p===void 0||p.count!==M){let m=function(){N.dispose(),i.delete(h),h.removeEventListener("dispose",m)};p!==void 0&&p.texture.dispose();const _=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,D=h.morphAttributes.color!==void 0,f=h.morphAttributes.position||[],o=h.morphAttributes.normal||[],v=h.morphAttributes.color||[];let b=0;_===!0&&(b=1),E===!0&&(b=2),D===!0&&(b=3);let T=h.attributes.position.count*b,F=1;T>n.maxTextureSize&&(F=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);const U=new Float32Array(T*F*4*M),N=new Da(U,T,F,M);N.type=Nt,N.needsUpdate=!0;const d=b*4;for(let $=0;$<M;$++){const L=f[$],V=o[$],z=v[$],k=T*F*4*$;for(let Y=0;Y<L.count;Y++){const B=Y*d;_===!0&&(l.fromBufferAttribute(L,Y),U[k+B+0]=l.x,U[k+B+1]=l.y,U[k+B+2]=l.z,U[k+B+3]=0),E===!0&&(l.fromBufferAttribute(V,Y),U[k+B+4]=l.x,U[k+B+5]=l.y,U[k+B+6]=l.z,U[k+B+7]=0),D===!0&&(l.fromBufferAttribute(z,Y),U[k+B+8]=l.x,U[k+B+9]=l.y,U[k+B+10]=l.z,U[k+B+11]=z.itemSize===4?l.w:1)}}p={count:M,texture:N,size:new mt(T,F)},i.set(h,p),h.addEventListener("dispose",m)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)C.getUniforms().setValue(e,"morphTexture",c.morphTexture,t);else{let _=0;for(let D=0;D<g.length;D++)_+=g[D];const E=h.morphTargetsRelative?1:1-_;C.getUniforms().setValue(e,"morphTargetBaseInfluence",E),C.getUniforms().setValue(e,"morphTargetInfluences",g)}C.getUniforms().setValue(e,"morphTargetsTexture",p.texture,t),C.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:r}}function bc(e,n,t,i,l){let r=new WeakMap;function c(g){const A=l.render.frame,M=g.geometry,p=n.get(g,M);if(r.get(p)!==A&&(n.update(p),r.set(p,A)),g.isInstancedMesh&&(g.hasEventListener("dispose",C)===!1&&g.addEventListener("dispose",C),r.get(g)!==A&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),r.set(g,A))),g.isSkinnedMesh){const _=g.skeleton;r.get(_)!==A&&(_.update(),r.set(_,A))}return p}function h(){r=new WeakMap}function C(g){const A=g.target;A.removeEventListener("dispose",C),i.releaseStatesOfObject(A),t.remove(A.instanceMatrix),A.instanceColor!==null&&t.remove(A.instanceColor)}return{update:c,dispose:h}}const Cc={[Va]:"LINEAR_TONE_MAPPING",[Ha]:"REINHARD_TONE_MAPPING",[Ga]:"CINEON_TONE_MAPPING",[Ba]:"ACES_FILMIC_TONE_MAPPING",[Oa]:"AGX_TONE_MAPPING",[Fa]:"NEUTRAL_TONE_MAPPING",[ya]:"CUSTOM_TONE_MAPPING"};function Pc(e,n,t,i,l){const r=new Rt(n,t,{type:e,depthBuffer:i,stencilBuffer:l}),c=new Rt(n,t,{type:Ft,depthBuffer:!1,stencilBuffer:!1}),h=new pn;h.setAttribute("position",new ci([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ci([0,2,0,0,2,0],2));const C=new lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new dt(h,C),A=new Ea(-1,1,1,-1,0,1);let M=null,p=null,_=!1,E,D=null,f=[],o=!1;this.setSize=function(v,b){r.setSize(v,b),c.setSize(v,b);for(let T=0;T<f.length;T++){const F=f[T];F.setSize&&F.setSize(v,b)}},this.setEffects=function(v){f=v,o=f.length>0&&f[0].isRenderPass===!0;const b=r.width,T=r.height;for(let F=0;F<f.length;F++){const U=f[F];U.setSize&&U.setSize(b,T)}},this.begin=function(v,b){if(_||v.toneMapping===At&&f.length===0)return!1;if(D=b,b!==null){const T=b.width,F=b.height;(r.width!==T||r.height!==F)&&this.setSize(T,F)}return o===!1&&v.setRenderTarget(r),E=v.toneMapping,v.toneMapping=At,!0},this.hasRenderPass=function(){return o},this.end=function(v,b){v.toneMapping=E,_=!0;let T=r,F=c;for(let U=0;U<f.length;U++){const N=f[U];if(N.enabled!==!1&&(N.render(v,F,T,b),N.needsSwap!==!1)){const d=T;T=F,F=d}}if(M!==v.outputColorSpace||p!==v.toneMapping){M=v.outputColorSpace,p=v.toneMapping,C.defines={},it.getTransfer(M)===$e&&(C.defines.SRGB_TRANSFER="");const U=Cc[p];U&&(C.defines[U]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(D),v.render(g,A),D=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),c.dispose(),h.dispose(),C.dispose()}}const Xa=new Eo,Kn=new An(1,1),Ya=new Da,qa=new mo,Ka=new Na,na=[],ia=[],aa=new Float32Array(16),ra=new Float32Array(9),oa=new Float32Array(4);function en(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let r=na[l];if(r===void 0&&(r=new Float32Array(l),na[l]=r),n!==0){i.toArray(r,0);for(let c=1,h=0;c!==n;++c)h+=t,e[c].toArray(r,h)}return r}function rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function ot(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Ln(e,n){let t=ia[n];t===void 0&&(t=new Int32Array(n),ia[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Lc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Uc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2fv(this.addr,n),ot(t,n)}}function Dc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(rt(t,n))return;e.uniform3fv(this.addr,n),ot(t,n)}}function wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4fv(this.addr,n),ot(t,n)}}function Ic(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),ot(t,n)}else{if(rt(t,i))return;oa.set(i),e.uniformMatrix2fv(this.addr,!1,oa),ot(t,i)}}function Nc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),ot(t,n)}else{if(rt(t,i))return;ra.set(i),e.uniformMatrix3fv(this.addr,!1,ra),ot(t,i)}}function yc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),ot(t,n)}else{if(rt(t,i))return;aa.set(i),e.uniformMatrix4fv(this.addr,!1,aa),ot(t,i)}}function Fc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Oc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2iv(this.addr,n),ot(t,n)}}function Bc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3iv(this.addr,n),ot(t,n)}}function Gc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4iv(this.addr,n),ot(t,n)}}function Hc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(rt(t,n))return;e.uniform2uiv(this.addr,n),ot(t,n)}}function Wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(rt(t,n))return;e.uniform3uiv(this.addr,n),ot(t,n)}}function kc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(rt(t,n))return;e.uniform4uiv(this.addr,n),ot(t,n)}}function zc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let r;this.type===e.SAMPLER_2D_SHADOW?(Kn.compareFunction=t.isReversedDepthBuffer()?Zn:Qn,r=Kn):r=Xa,t.setTexture2D(n||r,l)}function Xc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||qa,l)}function Yc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTextureCube(n||Ka,l)}function qc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||Ya,l)}function Kc(e){switch(e){case 5126:return Lc;case 35664:return Uc;case 35665:return Dc;case 35666:return wc;case 35674:return Ic;case 35675:return Nc;case 35676:return yc;case 5124:case 35670:return Fc;case 35667:case 35671:return Oc;case 35668:case 35672:return Bc;case 35669:case 35673:return Gc;case 5125:return Hc;case 36294:return Vc;case 36295:return Wc;case 36296:return kc;case 35678:case 36198:case 36298:case 36306:case 35682:return zc;case 35679:case 36299:case 36307:return Xc;case 35680:case 36300:case 36308:case 36293:return Yc;case 36289:case 36303:case 36311:case 36292:return qc}}function $c(e,n){e.uniform1fv(this.addr,n)}function Zc(e,n){const t=en(n,this.size,2);e.uniform2fv(this.addr,t)}function Qc(e,n){const t=en(n,this.size,3);e.uniform3fv(this.addr,t)}function Jc(e,n){const t=en(n,this.size,4);e.uniform4fv(this.addr,t)}function jc(e,n){const t=en(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function ef(e,n){const t=en(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function tf(e,n){const t=en(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function nf(e,n){e.uniform1iv(this.addr,n)}function af(e,n){e.uniform2iv(this.addr,n)}function rf(e,n){e.uniform3iv(this.addr,n)}function of(e,n){e.uniform4iv(this.addr,n)}function sf(e,n){e.uniform1uiv(this.addr,n)}function lf(e,n){e.uniform2uiv(this.addr,n)}function cf(e,n){e.uniform3uiv(this.addr,n)}function ff(e,n){e.uniform4uiv(this.addr,n)}function df(e,n,t){const i=this.cache,l=n.length,r=Ln(t,l);rt(i,r)||(e.uniform1iv(this.addr,r),ot(i,r));let c;this.type===e.SAMPLER_2D_SHADOW?c=Kn:c=Xa;for(let h=0;h!==l;++h)t.setTexture2D(n[h]||c,r[h])}function uf(e,n,t){const i=this.cache,l=n.length,r=Ln(t,l);rt(i,r)||(e.uniform1iv(this.addr,r),ot(i,r));for(let c=0;c!==l;++c)t.setTexture3D(n[c]||qa,r[c])}function pf(e,n,t){const i=this.cache,l=n.length,r=Ln(t,l);rt(i,r)||(e.uniform1iv(this.addr,r),ot(i,r));for(let c=0;c!==l;++c)t.setTextureCube(n[c]||Ka,r[c])}function hf(e,n,t){const i=this.cache,l=n.length,r=Ln(t,l);rt(i,r)||(e.uniform1iv(this.addr,r),ot(i,r));for(let c=0;c!==l;++c)t.setTexture2DArray(n[c]||Ya,r[c])}function mf(e){switch(e){case 5126:return $c;case 35664:return Zc;case 35665:return Qc;case 35666:return Jc;case 35674:return jc;case 35675:return ef;case 35676:return tf;case 5124:case 35670:return nf;case 35667:case 35671:return af;case 35668:case 35672:return rf;case 35669:case 35673:return of;case 5125:return sf;case 36294:return lf;case 36295:return cf;case 36296:return ff;case 35678:case 36198:case 36298:case 36306:case 35682:return df;case 35679:case 36299:case 36307:return uf;case 35680:case 36300:case 36308:case 36293:return pf;case 36289:case 36303:case 36311:case 36292:return hf}}class _f{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kc(t.type)}}class gf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mf(t.type)}}class vf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let r=0,c=l.length;r!==c;++r){const h=l[r];h.setValue(n,t[h.id],i)}}}const zn=/(\w+)(\])?(\[|\.)?/g;function sa(e,n){e.seq.push(n),e.map[n.id]=n}function Sf(e,n,t){const i=e.name,l=i.length;for(zn.lastIndex=0;;){const r=zn.exec(i),c=zn.lastIndex;let h=r[1];const C=r[2]==="]",g=r[3];if(C&&(h=h|0),g===void 0||g==="["&&c+2===l){sa(t,g===void 0?new _f(h,e,n):new gf(h,e,n));break}else{let M=t.map[h];M===void 0&&(M=new vf(h),sa(t,M)),t=M}}}class Tn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const h=n.getActiveUniform(t,c),C=n.getUniformLocation(t,h.name);Sf(h,C,this)}const l=[],r=[];for(const c of this.seq)c.type===n.SAMPLER_2D_SHADOW||c.type===n.SAMPLER_CUBE_SHADOW||c.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(c):r.push(c);l.length>0&&(this.seq=l.concat(r))}setValue(n,t,i,l){const r=this.map[t];r!==void 0&&r.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let r=0,c=t.length;r!==c;++r){const h=t[r],C=i[h.id];C.needsUpdate!==!1&&h.setValue(n,C.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,r=n.length;l!==r;++l){const c=n[l];c.id in t&&i.push(c)}return i}}function la(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Ef=37297;let xf=0;function Mf(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let c=l;c<r;c++){const h=c+1;i.push(`${h===n?">":" "} ${h}: ${t[c]}`)}return i.join(`
`)}const ca=new Be;function Tf(e){it._getMatrix(ca,it.workingColorSpace,e);const n=`mat3( ${ca.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(e)){case Wa:return[n,"LinearTransferOETF"];case $e:return[n,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function fa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const c=/ERROR: 0:(\d+)/.exec(r);if(c){const h=parseInt(c[1]);return t.toUpperCase()+`

`+r+`

`+Mf(e.getShaderSource(n),h)}else return r}function Af(e,n){const t=Tf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Rf={[Va]:"Linear",[Ha]:"Reinhard",[Ga]:"Cineon",[Ba]:"ACESFilmic",[Oa]:"AgX",[Fa]:"Neutral",[ya]:"Custom"};function bf(e,n){const t=Rf[n];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sn=new Ne;function Cf(){it.getLuminanceCoefficients(Sn);const e=Sn.x.toFixed(4),n=Sn.y.toFixed(4),t=Sn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sn).join(`
`)}function Lf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Uf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const r=e.getActiveAttrib(n,l),c=r.name;let h=1;r.type===e.FLOAT_MAT2&&(h=2),r.type===e.FLOAT_MAT3&&(h=3),r.type===e.FLOAT_MAT4&&(h=4),t[c]={type:r.type,location:e.getAttribLocation(n,c),locationSize:h}}return t}function sn(e){return e!==""}function da(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ua(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Df=/^[ \t]*#include +<([\w\d./]+)>/gm;function $n(e){return e.replace(Df,If)}const wf=new Map;function If(e,n){let t=Ue[n];if(t===void 0){const i=wf.get(n);if(i!==void 0)t=Ue[i],Ye('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,i);else throw new Error("Can not resolve #include <"+n+">")}return $n(t)}const Nf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pa(e){return e.replace(Nf,yf)}function yf(e,n,t,i){let l="";for(let r=parseInt(n);r<parseInt(t);r++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return l}function ha(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Ff={[xn]:"SHADOWMAP_TYPE_PCF",[on]:"SHADOWMAP_TYPE_VSM"};function Of(e){return Ff[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Bf={[cn]:"ENVMAP_TYPE_CUBE",[Qt]:"ENVMAP_TYPE_CUBE",[Cn]:"ENVMAP_TYPE_CUBE_UV"};function Gf(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Bf[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Hf={[Qt]:"ENVMAP_MODE_REFRACTION"};function Vf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Hf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Wf={[So]:"ENVMAP_BLENDING_MULTIPLY",[vo]:"ENVMAP_BLENDING_MIX",[go]:"ENVMAP_BLENDING_ADD"};function kf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Wf[e.combine]||"ENVMAP_BLENDING_NONE"}function zf(e){const n=e.envMapCubeUVHeight;if(n===null)return null;const t=Math.log2(n)-2,i=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Xf(e,n,t,i){const l=e.getContext(),r=t.defines;let c=t.vertexShader,h=t.fragmentShader;const C=Of(t),g=Gf(t),A=Vf(t),M=kf(t),p=zf(t),_=Pf(t),E=Lf(r),D=l.createProgram();let f,o,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(sn).join(`
`),f.length>0&&(f+=`
`),o=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(sn).join(`
`),o.length>0&&(o+=`
`)):(f=[ha(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+C:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sn).join(`
`),o=[ha(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+A:"",t.envMap?"#define "+M:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+C:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==At?"#define TONE_MAPPING":"",t.toneMapping!==At?Ue.tonemapping_pars_fragment:"",t.toneMapping!==At?bf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Af("linearToOutputTexel",t.outputColorSpace),Cf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sn).join(`
`)),c=$n(c),c=da(c,t),c=ua(c,t),h=$n(h),h=da(h,t),h=ua(h,t),c=pa(c),h=pa(h),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,o=["#define varying in",t.glslVersion===Ki?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ki?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const b=v+f+c,T=v+o+h,F=la(l,l.VERTEX_SHADER,b),U=la(l,l.FRAGMENT_SHADER,T);l.attachShader(D,F),l.attachShader(D,U),t.index0AttributeName!==void 0?l.bindAttribLocation(D,0,t.index0AttributeName):t.morphTargets===!0&&l.bindAttribLocation(D,0,"position"),l.linkProgram(D);function N(L){if(e.debug.checkShaderErrors){const V=l.getProgramInfoLog(D)||"",z=l.getShaderInfoLog(F)||"",k=l.getShaderInfoLog(U)||"",Y=V.trim(),B=z.trim(),O=k.trim();let ie=!0,ae=!0;if(l.getProgramParameter(D,l.LINK_STATUS)===!1)if(ie=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,D,F,U);else{const Me=fa(l,F,"vertex"),Ae=fa(l,U,"fragment");Ze("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(D,l.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+Me+`
`+Ae)}else Y!==""?Ye("WebGLProgram: Program Info Log:",Y):(B===""||O==="")&&(ae=!1);ae&&(L.diagnostics={runnable:ie,programLog:Y,vertexShader:{log:B,prefix:f},fragmentShader:{log:O,prefix:o}})}l.deleteShader(F),l.deleteShader(U),d=new Tn(l,D),m=Uf(l,D)}let d;this.getUniforms=function(){return d===void 0&&N(this),d};let m;this.getAttributes=function(){return m===void 0&&N(this),m};let $=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=l.getProgramParameter(D,Ef)),$},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(D),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xf++,this.cacheKey=n,this.usedTimes=1,this.program=D,this.vertexShader=F,this.fragmentShader=U,this}let Yf=0;class qf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const t=n.vertexShader,i=n.fragmentShader,l=this._getShaderStage(t),r=this._getShaderStage(i),c=this._getShaderCacheForMaterial(n);return c.has(l)===!1&&(c.add(l),l.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Kf(n),t.set(n,i)),i}}class Kf{constructor(n){this.id=Yf++,this.code=n,this.usedTimes=0}}function $f(e,n,t,i,l,r){const c=new ho,h=new qf,C=new Set,g=[],A=new Map,M=i.logarithmicDepthBuffer;let p=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(d){return C.add(d),d===0?"uv":`uv${d}`}function D(d,m,$,L,V){const z=L.fog,k=V.geometry,Y=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?L.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,O=n.get(d.envMap||Y,B),ie=O&&O.mapping===Cn?O.image.height:null,ae=_[d.type];d.precision!==null&&(p=i.getMaxPrecision(d.precision),p!==d.precision&&Ye("WebGLProgram.getParameters:",d.precision,"not supported, using",p,"instead."));const Me=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ae=Me!==void 0?Me.length:0;let he=0;k.morphAttributes.position!==void 0&&(he=1),k.morphAttributes.normal!==void 0&&(he=2),k.morphAttributes.color!==void 0&&(he=3);let ye,Je,je,X;if(ae){const Ve=Mt[ae];ye=Ve.vertexShader,Je=Ve.fragmentShader}else ye=d.vertexShader,Je=d.fragmentShader,h.update(d),je=h.getVertexShaderID(d),X=h.getFragmentShaderID(d);const j=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),Le=V.isInstancedMesh===!0,Te=V.isBatchedMesh===!0,be=!!d.map,st=!!d.matcap,Fe=!!O,He=!!d.aoMap,ze=!!d.lightMap,De=!!d.bumpMap,tt=!!d.normalMap,S=!!d.displacementMap,at=!!d.emissiveMap,Ge=!!d.metalnessMap,qe=!!d.roughnessMap,ge=d.anisotropy>0,u=d.clearcoat>0,a=d.dispersion>0,R=d.iridescence>0,W=d.sheen>0,q=d.transmission>0,H=ge&&!!d.anisotropyMap,de=u&&!!d.clearcoatMap,ee=u&&!!d.clearcoatNormalMap,xe=u&&!!d.clearcoatRoughnessMap,Re=R&&!!d.iridescenceMap,K=R&&!!d.iridescenceThicknessMap,Q=W&&!!d.sheenColorMap,ue=W&&!!d.sheenRoughnessMap,me=!!d.specularMap,le=!!d.specularColorMap,we=!!d.specularIntensityMap,x=q&&!!d.transmissionMap,te=q&&!!d.thicknessMap,J=!!d.gradientMap,fe=!!d.alphaMap,Z=d.alphaTest>0,G=!!d.alphaHash,pe=!!d.extensions;let Ce=At;d.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=e.toneMapping);const Ke={shaderID:ae,shaderType:d.type,shaderName:d.name,vertexShader:ye,fragmentShader:Je,defines:d.defines,customVertexShaderID:je,customFragmentShaderID:X,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:p,batching:Te,batchingColor:Te&&V._colorsTexture!==null,instancing:Le,instancingColor:Le&&V.instanceColor!==null,instancingMorph:Le&&V.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bn,alphaToCoverage:!!d.alphaToCoverage,map:be,matcap:st,envMap:Fe,envMapMode:Fe&&O.mapping,envMapCubeUVHeight:ie,aoMap:He,lightMap:ze,bumpMap:De,normalMap:tt,displacementMap:S,emissiveMap:at,normalMapObjectSpace:tt&&d.normalMapType===co,normalMapTangentSpace:tt&&d.normalMapType===lo,metalnessMap:Ge,roughnessMap:qe,anisotropy:ge,anisotropyMap:H,clearcoat:u,clearcoatMap:de,clearcoatNormalMap:ee,clearcoatRoughnessMap:xe,dispersion:a,iridescence:R,iridescenceMap:Re,iridescenceThicknessMap:K,sheen:W,sheenColorMap:Q,sheenRoughnessMap:ue,specularMap:me,specularColorMap:le,specularIntensityMap:we,transmission:q,transmissionMap:x,thicknessMap:te,gradientMap:J,opaque:d.transparent===!1&&d.blending===Mn&&d.alphaToCoverage===!1,alphaMap:fe,alphaTest:Z,alphaHash:G,combine:d.combine,mapUv:be&&E(d.map.channel),aoMapUv:He&&E(d.aoMap.channel),lightMapUv:ze&&E(d.lightMap.channel),bumpMapUv:De&&E(d.bumpMap.channel),normalMapUv:tt&&E(d.normalMap.channel),displacementMapUv:S&&E(d.displacementMap.channel),emissiveMapUv:at&&E(d.emissiveMap.channel),metalnessMapUv:Ge&&E(d.metalnessMap.channel),roughnessMapUv:qe&&E(d.roughnessMap.channel),anisotropyMapUv:H&&E(d.anisotropyMap.channel),clearcoatMapUv:de&&E(d.clearcoatMap.channel),clearcoatNormalMapUv:ee&&E(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&E(d.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&E(d.iridescenceMap.channel),iridescenceThicknessMapUv:K&&E(d.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&E(d.sheenColorMap.channel),sheenRoughnessMapUv:ue&&E(d.sheenRoughnessMap.channel),specularMapUv:me&&E(d.specularMap.channel),specularColorMapUv:le&&E(d.specularColorMap.channel),specularIntensityMapUv:we&&E(d.specularIntensityMap.channel),transmissionMapUv:x&&E(d.transmissionMap.channel),thicknessMapUv:te&&E(d.thicknessMap.channel),alphaMapUv:fe&&E(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(tt||ge),vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(be||fe),fog:!!z,useFog:d.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&tt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:ne,skinning:V.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:he,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:e.shadowMap.enabled&&$.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ce,decodeVideoTexture:be&&d.map.isVideoTexture===!0&&it.getTransfer(d.map.colorSpace)===$e,decodeVideoTextureEmissive:at&&d.emissiveMap.isVideoTexture===!0&&it.getTransfer(d.emissiveMap.colorSpace)===$e,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Pt,flipSided:d.side===ht,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:pe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&d.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ke.vertexUv1s=C.has(1),Ke.vertexUv2s=C.has(2),Ke.vertexUv3s=C.has(3),C.clear(),Ke}function f(d){const m=[];if(d.shaderID?m.push(d.shaderID):(m.push(d.customVertexShaderID),m.push(d.customFragmentShaderID)),d.defines!==void 0)for(const $ in d.defines)m.push($),m.push(d.defines[$]);return d.isRawShaderMaterial===!1&&(o(m,d),v(m,d),m.push(e.outputColorSpace)),m.push(d.customProgramCacheKey),m.join()}function o(d,m){d.push(m.precision),d.push(m.outputColorSpace),d.push(m.envMapMode),d.push(m.envMapCubeUVHeight),d.push(m.mapUv),d.push(m.alphaMapUv),d.push(m.lightMapUv),d.push(m.aoMapUv),d.push(m.bumpMapUv),d.push(m.normalMapUv),d.push(m.displacementMapUv),d.push(m.emissiveMapUv),d.push(m.metalnessMapUv),d.push(m.roughnessMapUv),d.push(m.anisotropyMapUv),d.push(m.clearcoatMapUv),d.push(m.clearcoatNormalMapUv),d.push(m.clearcoatRoughnessMapUv),d.push(m.iridescenceMapUv),d.push(m.iridescenceThicknessMapUv),d.push(m.sheenColorMapUv),d.push(m.sheenRoughnessMapUv),d.push(m.specularMapUv),d.push(m.specularColorMapUv),d.push(m.specularIntensityMapUv),d.push(m.transmissionMapUv),d.push(m.thicknessMapUv),d.push(m.combine),d.push(m.fogExp2),d.push(m.sizeAttenuation),d.push(m.morphTargetsCount),d.push(m.morphAttributeCount),d.push(m.numDirLights),d.push(m.numPointLights),d.push(m.numSpotLights),d.push(m.numSpotLightMaps),d.push(m.numHemiLights),d.push(m.numRectAreaLights),d.push(m.numDirLightShadows),d.push(m.numPointLightShadows),d.push(m.numSpotLightShadows),d.push(m.numSpotLightShadowsWithMaps),d.push(m.numLightProbes),d.push(m.shadowMapType),d.push(m.toneMapping),d.push(m.numClippingPlanes),d.push(m.numClipIntersection),d.push(m.depthPacking)}function v(d,m){c.disableAll(),m.instancing&&c.enable(0),m.instancingColor&&c.enable(1),m.instancingMorph&&c.enable(2),m.matcap&&c.enable(3),m.envMap&&c.enable(4),m.normalMapObjectSpace&&c.enable(5),m.normalMapTangentSpace&&c.enable(6),m.clearcoat&&c.enable(7),m.iridescence&&c.enable(8),m.alphaTest&&c.enable(9),m.vertexColors&&c.enable(10),m.vertexAlphas&&c.enable(11),m.vertexUv1s&&c.enable(12),m.vertexUv2s&&c.enable(13),m.vertexUv3s&&c.enable(14),m.vertexTangents&&c.enable(15),m.anisotropy&&c.enable(16),m.alphaHash&&c.enable(17),m.batching&&c.enable(18),m.dispersion&&c.enable(19),m.batchingColor&&c.enable(20),m.gradientMap&&c.enable(21),d.push(c.mask),c.disableAll(),m.fog&&c.enable(0),m.useFog&&c.enable(1),m.flatShading&&c.enable(2),m.logarithmicDepthBuffer&&c.enable(3),m.reversedDepthBuffer&&c.enable(4),m.skinning&&c.enable(5),m.morphTargets&&c.enable(6),m.morphNormals&&c.enable(7),m.morphColors&&c.enable(8),m.premultipliedAlpha&&c.enable(9),m.shadowMapEnabled&&c.enable(10),m.doubleSided&&c.enable(11),m.flipSided&&c.enable(12),m.useDepthPacking&&c.enable(13),m.dithering&&c.enable(14),m.transmission&&c.enable(15),m.sheen&&c.enable(16),m.opaque&&c.enable(17),m.pointsUvs&&c.enable(18),m.decodeVideoTexture&&c.enable(19),m.decodeVideoTextureEmissive&&c.enable(20),m.alphaToCoverage&&c.enable(21),d.push(c.mask)}function b(d){const m=_[d.type];let $;if(m){const L=Mt[m];$=so.clone(L.uniforms)}else $=d.uniforms;return $}function T(d,m){let $=A.get(m);return $!==void 0?++$.usedTimes:($=new Xf(e,m,d,l),g.push($),A.set(m,$)),$}function F(d){if(--d.usedTimes===0){const m=g.indexOf(d);g[m]=g[g.length-1],g.pop(),A.delete(d.cacheKey),d.destroy()}}function U(d){h.remove(d)}function N(){h.dispose()}return{getParameters:D,getProgramCacheKey:f,getUniforms:b,acquireProgram:T,releaseProgram:F,releaseShaderCache:U,programs:g,dispose:N}}function Zf(){let e=new WeakMap;function n(c){return e.has(c)}function t(c){let h=e.get(c);return h===void 0&&(h={},e.set(c,h)),h}function i(c){e.delete(c)}function l(c,h,C){e.get(c)[h]=C}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:r}}function Qf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ma(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function _a(){const e=[];let n=0;const t=[],i=[],l=[];function r(){n=0,t.length=0,i.length=0,l.length=0}function c(p){let _=0;return p.isInstancedMesh&&(_+=2),p.isSkinnedMesh&&(_+=1),_}function h(p,_,E,D,f,o){let v=e[n];return v===void 0?(v={id:p.id,object:p,geometry:_,material:E,materialVariant:c(p),groupOrder:D,renderOrder:p.renderOrder,z:f,group:o},e[n]=v):(v.id=p.id,v.object=p,v.geometry=_,v.material=E,v.materialVariant=c(p),v.groupOrder=D,v.renderOrder=p.renderOrder,v.z=f,v.group=o),n++,v}function C(p,_,E,D,f,o){const v=h(p,_,E,D,f,o);E.transmission>0?i.push(v):E.transparent===!0?l.push(v):t.push(v)}function g(p,_,E,D,f,o){const v=h(p,_,E,D,f,o);E.transmission>0?i.unshift(v):E.transparent===!0?l.unshift(v):t.unshift(v)}function A(p,_){t.length>1&&t.sort(p||Qf),i.length>1&&i.sort(_||ma),l.length>1&&l.sort(_||ma)}function M(){for(let p=n,_=e.length;p<_;p++){const E=e[p];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:l,init:r,push:C,unshift:g,finish:M,sort:A}}function Jf(){let e=new WeakMap;function n(i,l){const r=e.get(i);let c;return r===void 0?(c=new _a,e.set(i,[c])):l>=r.length?(c=new _a,r.push(c)):c=r[l],c}function t(){e=new WeakMap}return{get:n,dispose:t}}function jf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={direction:new Ne,color:new Qe};break;case"SpotLight":t={position:new Ne,direction:new Ne,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ne,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ne,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Ne,halfWidth:new Ne,halfHeight:new Ne};break}return e[n.id]=t,t}}}function ed(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let td=0;function nd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function id(e){const n=new jf,t=ed(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)i.probe.push(new Ne);const l=new Ne,r=new Jt,c=new Jt;function h(g){let A=0,M=0,p=0;for(let m=0;m<9;m++)i.probe[m].set(0,0,0);let _=0,E=0,D=0,f=0,o=0,v=0,b=0,T=0,F=0,U=0,N=0;g.sort(nd);for(let m=0,$=g.length;m<$;m++){const L=g[m],V=L.color,z=L.intensity,k=L.distance;let Y=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===un?Y=L.shadow.map.texture:Y=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)A+=V.r*z,M+=V.g*z,p+=V.b*z;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],z);N++}else if(L.isDirectionalLight){const B=n.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const O=L.shadow,ie=t.get(L);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,i.directionalShadow[_]=ie,i.directionalShadowMap[_]=Y,i.directionalShadowMatrix[_]=L.shadow.matrix,v++}i.directional[_]=B,_++}else if(L.isSpotLight){const B=n.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(V).multiplyScalar(z),B.distance=k,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[D]=B;const O=L.shadow;if(L.map&&(i.spotLightMap[F]=L.map,F++,O.updateMatrices(L),L.castShadow&&U++),i.spotLightMatrix[D]=O.matrix,L.castShadow){const ie=t.get(L);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,i.spotShadow[D]=ie,i.spotShadowMap[D]=Y,T++}D++}else if(L.isRectAreaLight){const B=n.get(L);B.color.copy(V).multiplyScalar(z),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[f]=B,f++}else if(L.isPointLight){const B=n.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const O=L.shadow,ie=t.get(L);ie.shadowIntensity=O.intensity,ie.shadowBias=O.bias,ie.shadowNormalBias=O.normalBias,ie.shadowRadius=O.radius,ie.shadowMapSize=O.mapSize,ie.shadowCameraNear=O.camera.near,ie.shadowCameraFar=O.camera.far,i.pointShadow[E]=ie,i.pointShadowMap[E]=Y,i.pointShadowMatrix[E]=L.shadow.matrix,b++}i.point[E]=B,E++}else if(L.isHemisphereLight){const B=n.get(L);B.skyColor.copy(L.color).multiplyScalar(z),B.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[o]=B,o++}}f>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=M,i.ambient[2]=p;const d=i.hash;(d.directionalLength!==_||d.pointLength!==E||d.spotLength!==D||d.rectAreaLength!==f||d.hemiLength!==o||d.numDirectionalShadows!==v||d.numPointShadows!==b||d.numSpotShadows!==T||d.numSpotMaps!==F||d.numLightProbes!==N)&&(i.directional.length=_,i.spot.length=D,i.rectArea.length=f,i.point.length=E,i.hemi.length=o,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=T+F-U,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=N,d.directionalLength=_,d.pointLength=E,d.spotLength=D,d.rectAreaLength=f,d.hemiLength=o,d.numDirectionalShadows=v,d.numPointShadows=b,d.numSpotShadows=T,d.numSpotMaps=F,d.numLightProbes=N,i.version=td++)}function C(g,A){let M=0,p=0,_=0,E=0,D=0;const f=A.matrixWorldInverse;for(let o=0,v=g.length;o<v;o++){const b=g[o];if(b.isDirectionalLight){const T=i.directional[M];T.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(f),M++}else if(b.isSpotLight){const T=i.spot[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(b.matrixWorld),l.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(f),_++}else if(b.isRectAreaLight){const T=i.rectArea[E];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),c.identity(),r.copy(b.matrixWorld),r.premultiply(f),c.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(c),T.halfHeight.applyMatrix4(c),E++}else if(b.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){const T=i.hemi[D];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),D++}}}return{setup:h,setupView:C,state:i}}function ga(e){const n=new id(e),t=[],i=[];function l(A){g.camera=A,t.length=0,i.length=0}function r(A){t.push(A)}function c(A){i.push(A)}function h(){n.setup(t)}function C(A){n.setupView(t,A)}const g={lightsArray:t,shadowsArray:i,camera:null,lights:n,transmissionRenderTarget:{}};return{init:l,state:g,setupLights:h,setupLightsView:C,pushLight:r,pushShadow:c}}function ad(e){let n=new WeakMap;function t(l,r=0){const c=n.get(l);let h;return c===void 0?(h=new ga(e),n.set(l,[h])):r>=c.length?(h=new ga(e),c.push(h)):h=c[r],h}function i(){n=new WeakMap}return{get:t,dispose:i}}const rd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,od=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sd=[new Ne(1,0,0),new Ne(-1,0,0),new Ne(0,1,0),new Ne(0,-1,0),new Ne(0,0,1),new Ne(0,0,-1)],ld=[new Ne(0,-1,0),new Ne(0,-1,0),new Ne(0,0,1),new Ne(0,0,-1),new Ne(0,-1,0),new Ne(0,-1,0)],va=new Jt,an=new Ne,Xn=new Ne;function cd(e,n,t){let i=new xa;const l=new mt,r=new mt,c=new pt,h=new Hr,C=new Vr,g={},A=t.maxTextureSize,M={[fn]:ht,[ht]:fn,[Pt]:Pt},p=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:rd,fragmentShader:od}),_=p.clone();_.defines.HORIZONTAL_PASS=1;const E=new pn;E.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new dt(E,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xn;let o=this.type;this.render=function(U,N,d){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||U.length===0)return;this.type===Wr&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=xn);const m=e.getRenderTarget(),$=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),V=e.state;V.setBlending(Ut),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=o!==this.type;z&&N.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Y=>Y.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Y=U.length;k<Y;k++){const B=U[k],O=B.shadow;if(O===void 0){Ye("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;l.copy(O.mapSize);const ie=O.getFrameExtents();l.multiply(ie),r.copy(O.mapSize),(l.x>A||l.y>A)&&(l.x>A&&(r.x=Math.floor(A/ie.x),l.x=r.x*ie.x,O.mapSize.x=r.x),l.y>A&&(r.y=Math.floor(A/ie.y),l.y=r.y*ie.y,O.mapSize.y=r.y));const ae=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=ae,O.map===null||z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===on){if(B.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Rt(l.x,l.y,{format:un,type:Ft,minFilter:gt,magFilter:gt,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new An(l.x,l.y,Nt),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=jt,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Wt,O.map.depthTexture.magFilter=Wt}else B.isPointLight?(O.map=new za(l.x),O.map.depthTexture=new kr(l.x,kt)):(O.map=new Rt(l.x,l.y),O.map.depthTexture=new An(l.x,l.y,kt)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=jt,this.type===xn?(O.map.depthTexture.compareFunction=ae?Zn:Qn,O.map.depthTexture.minFilter=gt,O.map.depthTexture.magFilter=gt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Wt,O.map.depthTexture.magFilter=Wt);O.camera.updateProjectionMatrix()}const Me=O.map.isWebGLCubeRenderTarget?6:1;for(let Ae=0;Ae<Me;Ae++){if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,Ae),e.clear();else{Ae===0&&(e.setRenderTarget(O.map),e.clear());const he=O.getViewport(Ae);c.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),V.viewport(c)}if(B.isPointLight){const he=O.camera,ye=O.matrix,Je=B.distance||he.far;Je!==he.far&&(he.far=Je,he.updateProjectionMatrix()),an.setFromMatrixPosition(B.matrixWorld),he.position.copy(an),Xn.copy(he.position),Xn.add(sd[Ae]),he.up.copy(ld[Ae]),he.lookAt(Xn),he.updateMatrixWorld(),ye.makeTranslation(-an.x,-an.y,-an.z),va.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),O._frustum.setFromProjectionMatrix(va,he.coordinateSystem,he.reversedDepth)}else O.updateMatrices(B);i=O.getFrustum(),T(N,d,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===on&&v(O,d),O.needsUpdate=!1}o=this.type,f.needsUpdate=!1,e.setRenderTarget(m,$,L)};function v(U,N){const d=n.update(D);p.defines.VSM_SAMPLES!==U.blurSamples&&(p.defines.VSM_SAMPLES=U.blurSamples,_.defines.VSM_SAMPLES=U.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Rt(l.x,l.y,{format:un,type:Ft})),p.uniforms.shadow_pass.value=U.map.depthTexture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,e.setRenderTarget(U.mapPass),e.clear(),e.renderBufferDirect(N,null,d,p,D,null),_.uniforms.shadow_pass.value=U.mapPass.texture,_.uniforms.resolution.value=U.mapSize,_.uniforms.radius.value=U.radius,e.setRenderTarget(U.map),e.clear(),e.renderBufferDirect(N,null,d,_,D,null)}function b(U,N,d,m){let $=null;const L=d.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(L!==void 0)$=L;else if($=d.isPointLight===!0?C:h,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const V=$.uuid,z=N.uuid;let k=g[V];k===void 0&&(k={},g[V]=k);let Y=k[z];Y===void 0&&(Y=$.clone(),k[z]=Y,N.addEventListener("dispose",F)),$=Y}if($.visible=N.visible,$.wireframe=N.wireframe,m===on?$.side=N.shadowSide!==null?N.shadowSide:N.side:$.side=N.shadowSide!==null?N.shadowSide:M[N.side],$.alphaMap=N.alphaMap,$.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,$.map=N.map,$.clipShadows=N.clipShadows,$.clippingPlanes=N.clippingPlanes,$.clipIntersection=N.clipIntersection,$.displacementMap=N.displacementMap,$.displacementScale=N.displacementScale,$.displacementBias=N.displacementBias,$.wireframeLinewidth=N.wireframeLinewidth,$.linewidth=N.linewidth,d.isPointLight===!0&&$.isMeshDistanceMaterial===!0){const V=e.properties.get($);V.light=d}return $}function T(U,N,d,m,$){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&$===on)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,U.matrixWorld);const z=n.update(U),k=U.material;if(Array.isArray(k)){const Y=z.groups;for(let B=0,O=Y.length;B<O;B++){const ie=Y[B],ae=k[ie.materialIndex];if(ae&&ae.visible){const Me=b(U,ae,m,$);U.onBeforeShadow(e,U,N,d,z,Me,ie),e.renderBufferDirect(d,null,z,Me,U,ie),U.onAfterShadow(e,U,N,d,z,Me,ie)}}}else if(k.visible){const Y=b(U,k,m,$);U.onBeforeShadow(e,U,N,d,z,Y,null),e.renderBufferDirect(d,null,z,Y,U,null),U.onAfterShadow(e,U,N,d,z,Y,null)}}const V=U.children;for(let z=0,k=V.length;z<k;z++)T(V[z],N,d,m,$)}function F(U){U.target.removeEventListener("dispose",F);for(const d in g){const m=g[d],$=U.target.uuid;$ in m&&(m[$].dispose(),delete m[$])}}}function fd(e,n){function t(){let x=!1;const te=new pt;let J=null;const fe=new pt(0,0,0,0);return{setMask:function(Z){J!==Z&&!x&&(e.colorMask(Z,Z,Z,Z),J=Z)},setLocked:function(Z){x=Z},setClear:function(Z,G,pe,Ce,Ke){Ke===!0&&(Z*=Ce,G*=Ce,pe*=Ce),te.set(Z,G,pe,Ce),fe.equals(te)===!1&&(e.clearColor(Z,G,pe,Ce),fe.copy(te))},reset:function(){x=!1,J=null,fe.set(-1,0,0,0)}}}function i(){let x=!1,te=!1,J=null,fe=null,Z=null;return{setReversed:function(G){if(te!==G){const pe=n.get("EXT_clip_control");G?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),te=G;const Ce=Z;Z=null,this.setClear(Ce)}},getReversed:function(){return te},setTest:function(G){G?j(e.DEPTH_TEST):ne(e.DEPTH_TEST)},setMask:function(G){J!==G&&!x&&(e.depthMask(G),J=G)},setFunc:function(G){if(te&&(G=xo[G]),fe!==G){switch(G){case io:e.depthFunc(e.NEVER);break;case no:e.depthFunc(e.ALWAYS);break;case to:e.depthFunc(e.LESS);break;case fi:e.depthFunc(e.LEQUAL);break;case eo:e.depthFunc(e.EQUAL);break;case jr:e.depthFunc(e.GEQUAL);break;case Jr:e.depthFunc(e.GREATER);break;case Qr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=G}},setLocked:function(G){x=G},setClear:function(G){Z!==G&&(Z=G,te&&(G=1-G),e.clearDepth(G))},reset:function(){x=!1,J=null,fe=null,Z=null,te=!1}}}function l(){let x=!1,te=null,J=null,fe=null,Z=null,G=null,pe=null,Ce=null,Ke=null;return{setTest:function(Ve){x||(Ve?j(e.STENCIL_TEST):ne(e.STENCIL_TEST))},setMask:function(Ve){te!==Ve&&!x&&(e.stencilMask(Ve),te=Ve)},setFunc:function(Ve,bt,Ct){(J!==Ve||fe!==bt||Z!==Ct)&&(e.stencilFunc(Ve,bt,Ct),J=Ve,fe=bt,Z=Ct)},setOp:function(Ve,bt,Ct){(G!==Ve||pe!==bt||Ce!==Ct)&&(e.stencilOp(Ve,bt,Ct),G=Ve,pe=bt,Ce=Ct)},setLocked:function(Ve){x=Ve},setClear:function(Ve){Ke!==Ve&&(e.clearStencil(Ve),Ke=Ve)},reset:function(){x=!1,te=null,J=null,fe=null,Z=null,G=null,pe=null,Ce=null,Ke=null}}}const r=new t,c=new i,h=new l,C=new WeakMap,g=new WeakMap;let A={},M={},p=new WeakMap,_=[],E=null,D=!1,f=null,o=null,v=null,b=null,T=null,F=null,U=null,N=new Qe(0,0,0),d=0,m=!1,$=null,L=null,V=null,z=null,k=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,O=0;const ie=e.getParameter(e.VERSION);ie.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(ie)[1]),B=O>=1):ie.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),B=O>=2);let ae=null,Me={};const Ae=e.getParameter(e.SCISSOR_BOX),he=e.getParameter(e.VIEWPORT),ye=new pt().fromArray(Ae),Je=new pt().fromArray(he);function je(x,te,J,fe){const Z=new Uint8Array(4),G=e.createTexture();e.bindTexture(x,G),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pe=0;pe<J;pe++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(te+pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return G}const X={};X[e.TEXTURE_2D]=je(e.TEXTURE_2D,e.TEXTURE_2D,1),X[e.TEXTURE_CUBE_MAP]=je(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[e.TEXTURE_2D_ARRAY]=je(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),X[e.TEXTURE_3D]=je(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),c.setClear(1),h.setClear(0),j(e.DEPTH_TEST),c.setFunc(fi),De(!1),tt(ki),j(e.CULL_FACE),He(Ut);function j(x){A[x]!==!0&&(e.enable(x),A[x]=!0)}function ne(x){A[x]!==!1&&(e.disable(x),A[x]=!1)}function Le(x,te){return M[x]!==te?(e.bindFramebuffer(x,te),M[x]=te,x===e.DRAW_FRAMEBUFFER&&(M[e.FRAMEBUFFER]=te),x===e.FRAMEBUFFER&&(M[e.DRAW_FRAMEBUFFER]=te),!0):!1}function Te(x,te){let J=_,fe=!1;if(x){J=p.get(te),J===void 0&&(J=[],p.set(te,J));const Z=x.textures;if(J.length!==Z.length||J[0]!==e.COLOR_ATTACHMENT0){for(let G=0,pe=Z.length;G<pe;G++)J[G]=e.COLOR_ATTACHMENT0+G;J.length=Z.length,fe=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,fe=!0);fe&&e.drawBuffers(J)}function be(x){return E!==x?(e.useProgram(x),E=x,!0):!1}const st={[tn]:e.FUNC_ADD,[hr]:e.FUNC_SUBTRACT,[pr]:e.FUNC_REVERSE_SUBTRACT};st[Mo]=e.MIN,st[To]=e.MAX;const Fe={[Lr]:e.ZERO,[Pr]:e.ONE,[Cr]:e.SRC_COLOR,[br]:e.SRC_ALPHA,[Rr]:e.SRC_ALPHA_SATURATE,[Ar]:e.DST_COLOR,[Tr]:e.DST_ALPHA,[Mr]:e.ONE_MINUS_SRC_COLOR,[xr]:e.ONE_MINUS_SRC_ALPHA,[Er]:e.ONE_MINUS_DST_COLOR,[Sr]:e.ONE_MINUS_DST_ALPHA,[vr]:e.CONSTANT_COLOR,[gr]:e.ONE_MINUS_CONSTANT_COLOR,[_r]:e.CONSTANT_ALPHA,[mr]:e.ONE_MINUS_CONSTANT_ALPHA};function He(x,te,J,fe,Z,G,pe,Ce,Ke,Ve){if(x===Ut){D===!0&&(ne(e.BLEND),D=!1);return}if(D===!1&&(j(e.BLEND),D=!0),x!==oo){if(x!==f||Ve!==m){if((o!==tn||T!==tn)&&(e.blendEquation(e.FUNC_ADD),o=tn,T=tn),Ve)switch(x){case Mn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yi:e.blendFunc(e.ONE,e.ONE);break;case Xi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case zi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",x);break}else switch(x){case Mn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Yi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Xi:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zi:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",x);break}v=null,b=null,F=null,U=null,N.set(0,0,0),d=0,f=x,m=Ve}return}Z=Z||te,G=G||J,pe=pe||fe,(te!==o||Z!==T)&&(e.blendEquationSeparate(st[te],st[Z]),o=te,T=Z),(J!==v||fe!==b||G!==F||pe!==U)&&(e.blendFuncSeparate(Fe[J],Fe[fe],Fe[G],Fe[pe]),v=J,b=fe,F=G,U=pe),(Ce.equals(N)===!1||Ke!==d)&&(e.blendColor(Ce.r,Ce.g,Ce.b,Ke),N.copy(Ce),d=Ke),f=x,m=!1}function ze(x,te){x.side===Pt?ne(e.CULL_FACE):j(e.CULL_FACE);let J=x.side===ht;te&&(J=!J),De(J),x.blending===Mn&&x.transparent===!1?He(Ut):He(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),c.setFunc(x.depthFunc),c.setTest(x.depthTest),c.setMask(x.depthWrite),r.setMask(x.colorWrite);const fe=x.stencilWrite;h.setTest(fe),fe&&(h.setMask(x.stencilWriteMask),h.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),h.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),at(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?j(e.SAMPLE_ALPHA_TO_COVERAGE):ne(e.SAMPLE_ALPHA_TO_COVERAGE)}function De(x){$!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),$=x)}function tt(x){x!==ao?(j(e.CULL_FACE),x!==L&&(x===ki?e.cullFace(e.BACK):x===ro?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ne(e.CULL_FACE),L=x}function S(x){x!==V&&(B&&e.lineWidth(x),V=x)}function at(x,te,J){x?(j(e.POLYGON_OFFSET_FILL),(z!==te||k!==J)&&(z=te,k=J,c.getReversed()&&(te=-te),e.polygonOffset(te,J))):ne(e.POLYGON_OFFSET_FILL)}function Ge(x){x?j(e.SCISSOR_TEST):ne(e.SCISSOR_TEST)}function qe(x){x===void 0&&(x=e.TEXTURE0+Y-1),ae!==x&&(e.activeTexture(x),ae=x)}function ge(x,te,J){J===void 0&&(ae===null?J=e.TEXTURE0+Y-1:J=ae);let fe=Me[J];fe===void 0&&(fe={type:void 0,texture:void 0},Me[J]=fe),(fe.type!==x||fe.texture!==te)&&(ae!==J&&(e.activeTexture(J),ae=J),e.bindTexture(x,te||X[x]),fe.type=x,fe.texture=te)}function u(){const x=Me[ae];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function a(){try{e.compressedTexImage2D(...arguments)}catch(x){Ze("WebGLState:",x)}}function R(){try{e.compressedTexImage3D(...arguments)}catch(x){Ze("WebGLState:",x)}}function W(){try{e.texSubImage2D(...arguments)}catch(x){Ze("WebGLState:",x)}}function q(){try{e.texSubImage3D(...arguments)}catch(x){Ze("WebGLState:",x)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(x){Ze("WebGLState:",x)}}function de(){try{e.compressedTexSubImage3D(...arguments)}catch(x){Ze("WebGLState:",x)}}function ee(){try{e.texStorage2D(...arguments)}catch(x){Ze("WebGLState:",x)}}function xe(){try{e.texStorage3D(...arguments)}catch(x){Ze("WebGLState:",x)}}function Re(){try{e.texImage2D(...arguments)}catch(x){Ze("WebGLState:",x)}}function K(){try{e.texImage3D(...arguments)}catch(x){Ze("WebGLState:",x)}}function Q(x){ye.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),ye.copy(x))}function ue(x){Je.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),Je.copy(x))}function me(x,te){let J=g.get(te);J===void 0&&(J=new WeakMap,g.set(te,J));let fe=J.get(x);fe===void 0&&(fe=e.getUniformBlockIndex(te,x.name),J.set(x,fe))}function le(x,te){const fe=g.get(te).get(x);C.get(te)!==fe&&(e.uniformBlockBinding(te,fe,x.__bindingPointIndex),C.set(te,fe))}function we(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),c.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),A={},ae=null,Me={},M={},p=new WeakMap,_=[],E=null,D=!1,f=null,o=null,v=null,b=null,T=null,F=null,U=null,N=new Qe(0,0,0),d=0,m=!1,$=null,L=null,V=null,z=null,k=null,ye.set(0,0,e.canvas.width,e.canvas.height),Je.set(0,0,e.canvas.width,e.canvas.height),r.reset(),c.reset(),h.reset()}return{buffers:{color:r,depth:c,stencil:h},enable:j,disable:ne,bindFramebuffer:Le,drawBuffers:Te,useProgram:be,setBlending:He,setMaterial:ze,setFlipSided:De,setCullFace:tt,setLineWidth:S,setPolygonOffset:at,setScissorTest:Ge,activeTexture:qe,bindTexture:ge,unbindTexture:u,compressedTexImage2D:a,compressedTexImage3D:R,texImage2D:Re,texImage3D:K,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:ee,texStorage3D:xe,texSubImage2D:W,texSubImage3D:q,compressedTexSubImage2D:H,compressedTexSubImage3D:de,scissor:Q,viewport:ue,reset:we}}function dd(e,n,t,i,l,r,c){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,C=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new mt,A=new WeakMap;let M;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(u,a){return _?new OffscreenCanvas(u,a):_o("canvas")}function D(u,a,R){let W=1;const q=ge(u);if((q.width>R||q.height>R)&&(W=R/Math.max(q.width,q.height)),W<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const H=Math.floor(W*q.width),de=Math.floor(W*q.height);M===void 0&&(M=E(H,de));const ee=a?E(H,de):M;return ee.width=H,ee.height=de,ee.getContext("2d").drawImage(u,0,0,H,de),Ye("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+H+"x"+de+")."),ee}else return"data"in u&&Ye("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),u;return u}function f(u){return u.generateMipmaps}function o(u){e.generateMipmap(u)}function v(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(u,a,R,W,q=!1){if(u!==null){if(e[u]!==void 0)return e[u];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let H=a;if(a===e.RED&&(R===e.FLOAT&&(H=e.R32F),R===e.HALF_FLOAT&&(H=e.R16F),R===e.UNSIGNED_BYTE&&(H=e.R8)),a===e.RED_INTEGER&&(R===e.UNSIGNED_BYTE&&(H=e.R8UI),R===e.UNSIGNED_SHORT&&(H=e.R16UI),R===e.UNSIGNED_INT&&(H=e.R32UI),R===e.BYTE&&(H=e.R8I),R===e.SHORT&&(H=e.R16I),R===e.INT&&(H=e.R32I)),a===e.RG&&(R===e.FLOAT&&(H=e.RG32F),R===e.HALF_FLOAT&&(H=e.RG16F),R===e.UNSIGNED_BYTE&&(H=e.RG8)),a===e.RG_INTEGER&&(R===e.UNSIGNED_BYTE&&(H=e.RG8UI),R===e.UNSIGNED_SHORT&&(H=e.RG16UI),R===e.UNSIGNED_INT&&(H=e.RG32UI),R===e.BYTE&&(H=e.RG8I),R===e.SHORT&&(H=e.RG16I),R===e.INT&&(H=e.RG32I)),a===e.RGB_INTEGER&&(R===e.UNSIGNED_BYTE&&(H=e.RGB8UI),R===e.UNSIGNED_SHORT&&(H=e.RGB16UI),R===e.UNSIGNED_INT&&(H=e.RGB32UI),R===e.BYTE&&(H=e.RGB8I),R===e.SHORT&&(H=e.RGB16I),R===e.INT&&(H=e.RGB32I)),a===e.RGBA_INTEGER&&(R===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),R===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),R===e.UNSIGNED_INT&&(H=e.RGBA32UI),R===e.BYTE&&(H=e.RGBA8I),R===e.SHORT&&(H=e.RGBA16I),R===e.INT&&(H=e.RGBA32I)),a===e.RGB&&(R===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),R===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),a===e.RGBA){const de=q?Wa:it.getTransfer(W);R===e.FLOAT&&(H=e.RGBA32F),R===e.HALF_FLOAT&&(H=e.RGBA16F),R===e.UNSIGNED_BYTE&&(H=de===$e?e.SRGB8_ALPHA8:e.RGBA8),R===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),R===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function T(u,a){let R;return u?a===null||a===kt||a===dn?R=e.DEPTH24_STENCIL8:a===Nt?R=e.DEPTH32F_STENCIL8:a===Rn&&(R=e.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===kt||a===dn?R=e.DEPTH_COMPONENT24:a===Nt?R=e.DEPTH_COMPONENT32F:a===Rn&&(R=e.DEPTH_COMPONENT16),R}function F(u,a){return f(u)===!0||u.isFramebufferTexture&&u.minFilter!==Wt&&u.minFilter!==gt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps!==void 0&&u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function U(u){const a=u.target;a.removeEventListener("dispose",U),d(a),a.isVideoTexture&&A.delete(a)}function N(u){const a=u.target;a.removeEventListener("dispose",N),$(a)}function d(u){const a=i.get(u);if(a.__webglInit===void 0)return;const R=u.source,W=p.get(R);if(W){const q=W[a.__cacheKey];q.usedTimes--,q.usedTimes===0&&m(u),Object.keys(W).length===0&&p.delete(R)}i.remove(u)}function m(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const R=u.source,W=p.get(R);delete W[a.__cacheKey],c.memory.textures--}function $(u){const a=i.get(u);if(u.depthTexture&&(u.depthTexture.dispose(),i.remove(u.depthTexture)),u.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(a.__webglFramebuffer[W]))for(let q=0;q<a.__webglFramebuffer[W].length;q++)e.deleteFramebuffer(a.__webglFramebuffer[W][q]);else e.deleteFramebuffer(a.__webglFramebuffer[W]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[W])}else{if(Array.isArray(a.__webglFramebuffer))for(let W=0;W<a.__webglFramebuffer.length;W++)e.deleteFramebuffer(a.__webglFramebuffer[W]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let W=0;W<a.__webglColorRenderbuffer.length;W++)a.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[W]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const R=u.textures;for(let W=0,q=R.length;W<q;W++){const H=i.get(R[W]);H.__webglTexture&&(e.deleteTexture(H.__webglTexture),c.memory.textures--),i.remove(R[W])}i.remove(u)}let L=0;function V(){L=0}function z(){const u=L;return u>=l.maxTextures&&Ye("WebGLTextures: Trying to use "+u+" texture units while this GPU supports only "+l.maxTextures),L+=1,u}function k(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function Y(u,a){const R=i.get(u);if(u.isVideoTexture&&Ge(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&R.__version!==u.version){const W=u.image;if(W===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{X(R,u,a);return}}else u.isExternalTexture&&(R.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,R.__webglTexture,e.TEXTURE0+a)}function B(u,a){const R=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&R.__version!==u.version){X(R,u,a);return}else u.isExternalTexture&&(R.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,R.__webglTexture,e.TEXTURE0+a)}function O(u,a){const R=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&R.__version!==u.version){X(R,u,a);return}t.bindTexture(e.TEXTURE_3D,R.__webglTexture,e.TEXTURE0+a)}function ie(u,a){const R=i.get(u);if(u.isCubeDepthTexture!==!0&&u.version>0&&R.__version!==u.version){j(R,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+a)}const ae={[Dr]:e.REPEAT,[Yn]:e.CLAMP_TO_EDGE,[Ur]:e.MIRRORED_REPEAT},Me={[Wt]:e.NEAREST,[wr]:e.NEAREST_MIPMAP_NEAREST,[gn]:e.NEAREST_MIPMAP_LINEAR,[gt]:e.LINEAR,[In]:e.LINEAR_MIPMAP_NEAREST,[$t]:e.LINEAR_MIPMAP_LINEAR},Ae={[Br]:e.NEVER,[Or]:e.ALWAYS,[Fr]:e.LESS,[Qn]:e.LEQUAL,[yr]:e.EQUAL,[Zn]:e.GEQUAL,[Nr]:e.GREATER,[Ir]:e.NOTEQUAL};function he(u,a){if(a.type===Nt&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===gt||a.magFilter===In||a.magFilter===gn||a.magFilter===$t||a.minFilter===gt||a.minFilter===In||a.minFilter===gn||a.minFilter===$t)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(u,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,ae[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,Me[a.magFilter]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,Me[a.minFilter]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,Ae[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Wt||a.minFilter!==gn&&a.minFilter!==$t||a.type===Nt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const R=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function ye(u,a){let R=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",U));const W=a.source;let q=p.get(W);q===void 0&&(q={},p.set(W,q));const H=k(a);if(H!==u.__cacheKey){q[H]===void 0&&(q[H]={texture:e.createTexture(),usedTimes:0},c.memory.textures++,R=!0),q[H].usedTimes++;const de=q[u.__cacheKey];de!==void 0&&(q[u.__cacheKey].usedTimes--,de.usedTimes===0&&m(a)),u.__cacheKey=H,u.__webglTexture=q[H].texture}return R}function Je(u,a,R){return Math.floor(Math.floor(u/R)/a)}function je(u,a,R,W){const H=u.updateRanges;if(H.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,R,W,a.data);else{H.sort((K,Q)=>K.start-Q.start);let de=0;for(let K=1;K<H.length;K++){const Q=H[de],ue=H[K],me=Q.start+Q.count,le=Je(ue.start,a.width,4),we=Je(Q.start,a.width,4);ue.start<=me+1&&le===we&&Je(ue.start+ue.count-1,a.width,4)===le?Q.count=Math.max(Q.count,ue.start+ue.count-Q.start):(++de,H[de]=ue)}H.length=de+1;const ee=e.getParameter(e.UNPACK_ROW_LENGTH),xe=e.getParameter(e.UNPACK_SKIP_PIXELS),Re=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let K=0,Q=H.length;K<Q;K++){const ue=H[K],me=Math.floor(ue.start/4),le=Math.ceil(ue.count/4),we=me%a.width,x=Math.floor(me/a.width),te=le,J=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,we),e.pixelStorei(e.UNPACK_SKIP_ROWS,x),t.texSubImage2D(e.TEXTURE_2D,0,we,x,te,J,R,W,a.data)}u.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ee),e.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,Re)}}function X(u,a,R){let W=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(W=e.TEXTURE_3D);const q=ye(u,a),H=a.source;t.bindTexture(W,u.__webglTexture,e.TEXTURE0+R);const de=i.get(H);if(H.version!==de.__version||q===!0){t.activeTexture(e.TEXTURE0+R);const ee=it.getPrimaries(it.workingColorSpace),xe=a.colorSpace===Kt?null:it.getPrimaries(a.colorSpace),Re=a.colorSpace===Kt||ee===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let K=D(a.image,!1,l.maxTextureSize);K=qe(a,K);const Q=r.convert(a.format,a.colorSpace),ue=r.convert(a.type);let me=b(a.internalFormat,Q,ue,a.colorSpace,a.isVideoTexture);he(W,a);let le;const we=a.mipmaps,x=a.isVideoTexture!==!0,te=de.__version===void 0||q===!0,J=H.dataReady,fe=F(a,K);if(a.isDepthTexture)me=T(a.format===Zt,a.type),te&&(x?t.texStorage2D(e.TEXTURE_2D,1,me,K.width,K.height):t.texImage2D(e.TEXTURE_2D,0,me,K.width,K.height,0,Q,ue,null));else if(a.isDataTexture)if(we.length>0){x&&te&&t.texStorage2D(e.TEXTURE_2D,fe,me,we[0].width,we[0].height);for(let Z=0,G=we.length;Z<G;Z++)le=we[Z],x?J&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,le.width,le.height,Q,ue,le.data):t.texImage2D(e.TEXTURE_2D,Z,me,le.width,le.height,0,Q,ue,le.data);a.generateMipmaps=!1}else x?(te&&t.texStorage2D(e.TEXTURE_2D,fe,me,K.width,K.height),J&&je(a,K,Q,ue)):t.texImage2D(e.TEXTURE_2D,0,me,K.width,K.height,0,Q,ue,K.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){x&&te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,me,we[0].width,we[0].height,K.depth);for(let Z=0,G=we.length;Z<G;Z++)if(le=we[Z],a.format!==Lt)if(Q!==null)if(x){if(J)if(a.layerUpdates.size>0){const pe=qi(le.width,le.height,a.format,a.type);for(const Ce of a.layerUpdates){const Ke=le.data.subarray(Ce*pe/le.data.BYTES_PER_ELEMENT,(Ce+1)*pe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Ce,le.width,le.height,1,Q,Ke)}a.clearLayerUpdates()}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,le.width,le.height,K.depth,Q,le.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,me,le.width,le.height,K.depth,0,le.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else x?J&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,le.width,le.height,K.depth,Q,ue,le.data):t.texImage3D(e.TEXTURE_2D_ARRAY,Z,me,le.width,le.height,K.depth,0,Q,ue,le.data)}else{x&&te&&t.texStorage2D(e.TEXTURE_2D,fe,me,we[0].width,we[0].height);for(let Z=0,G=we.length;Z<G;Z++)le=we[Z],a.format!==Lt?Q!==null?x?J&&t.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,le.width,le.height,Q,le.data):t.compressedTexImage2D(e.TEXTURE_2D,Z,me,le.width,le.height,0,le.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):x?J&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,le.width,le.height,Q,ue,le.data):t.texImage2D(e.TEXTURE_2D,Z,me,le.width,le.height,0,Q,ue,le.data)}else if(a.isDataArrayTexture)if(x){if(te&&t.texStorage3D(e.TEXTURE_2D_ARRAY,fe,me,K.width,K.height,K.depth),J)if(a.layerUpdates.size>0){const Z=qi(K.width,K.height,a.format,a.type);for(const G of a.layerUpdates){const pe=K.data.subarray(G*Z/K.data.BYTES_PER_ELEMENT,(G+1)*Z/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,G,K.width,K.height,1,Q,ue,pe)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Q,ue,K.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,me,K.width,K.height,K.depth,0,Q,ue,K.data);else if(a.isData3DTexture)x?(te&&t.texStorage3D(e.TEXTURE_3D,fe,me,K.width,K.height,K.depth),J&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Q,ue,K.data)):t.texImage3D(e.TEXTURE_3D,0,me,K.width,K.height,K.depth,0,Q,ue,K.data);else if(a.isFramebufferTexture){if(te)if(x)t.texStorage2D(e.TEXTURE_2D,fe,me,K.width,K.height);else{let Z=K.width,G=K.height;for(let pe=0;pe<fe;pe++)t.texImage2D(e.TEXTURE_2D,pe,me,Z,G,0,Q,ue,null),Z>>=1,G>>=1}}else if(we.length>0){if(x&&te){const Z=ge(we[0]);t.texStorage2D(e.TEXTURE_2D,fe,me,Z.width,Z.height)}for(let Z=0,G=we.length;Z<G;Z++)le=we[Z],x?J&&t.texSubImage2D(e.TEXTURE_2D,Z,0,0,Q,ue,le):t.texImage2D(e.TEXTURE_2D,Z,me,Q,ue,le);a.generateMipmaps=!1}else if(x){if(te){const Z=ge(K);t.texStorage2D(e.TEXTURE_2D,fe,me,Z.width,Z.height)}J&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,ue,K)}else t.texImage2D(e.TEXTURE_2D,0,me,Q,ue,K);f(a)&&o(W),de.__version=H.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function j(u,a,R){if(a.image.length!==6)return;const W=ye(u,a),q=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+R);const H=i.get(q);if(q.version!==H.__version||W===!0){t.activeTexture(e.TEXTURE0+R);const de=it.getPrimaries(it.workingColorSpace),ee=a.colorSpace===Kt?null:it.getPrimaries(a.colorSpace),xe=a.colorSpace===Kt||de===ee?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Re=a.isCompressedTexture||a.image[0].isCompressedTexture,K=a.image[0]&&a.image[0].isDataTexture,Q=[];for(let G=0;G<6;G++)!Re&&!K?Q[G]=D(a.image[G],!0,l.maxCubemapSize):Q[G]=K?a.image[G].image:a.image[G],Q[G]=qe(a,Q[G]);const ue=Q[0],me=r.convert(a.format,a.colorSpace),le=r.convert(a.type),we=b(a.internalFormat,me,le,a.colorSpace),x=a.isVideoTexture!==!0,te=H.__version===void 0||W===!0,J=q.dataReady;let fe=F(a,ue);he(e.TEXTURE_CUBE_MAP,a);let Z;if(Re){x&&te&&t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,we,ue.width,ue.height);for(let G=0;G<6;G++){Z=Q[G].mipmaps;for(let pe=0;pe<Z.length;pe++){const Ce=Z[pe];a.format!==Lt?me!==null?x?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,0,0,Ce.width,Ce.height,me,Ce.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,we,Ce.width,Ce.height,0,Ce.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):x?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,0,0,Ce.width,Ce.height,me,le,Ce.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe,we,Ce.width,Ce.height,0,me,le,Ce.data)}}}else{if(Z=a.mipmaps,x&&te){Z.length>0&&fe++;const G=ge(Q[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,fe,we,G.width,G.height)}for(let G=0;G<6;G++)if(K){x?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Q[G].width,Q[G].height,me,le,Q[G].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,we,Q[G].width,Q[G].height,0,me,le,Q[G].data);for(let pe=0;pe<Z.length;pe++){const Ke=Z[pe].image[G].image;x?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,0,0,Ke.width,Ke.height,me,le,Ke.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,we,Ke.width,Ke.height,0,me,le,Ke.data)}}else{x?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,me,le,Q[G]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,we,me,le,Q[G]);for(let pe=0;pe<Z.length;pe++){const Ce=Z[pe];x?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,0,0,me,le,Ce.image[G]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+G,pe+1,we,me,le,Ce.image[G])}}}f(a)&&o(e.TEXTURE_CUBE_MAP),H.__version=q.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function ne(u,a,R,W,q,H){const de=r.convert(R.format,R.colorSpace),ee=r.convert(R.type),xe=b(R.internalFormat,de,ee,R.colorSpace),Re=i.get(a),K=i.get(R);if(K.__renderTarget=a,!Re.__hasExternalTextures){const Q=Math.max(1,a.width>>H),ue=Math.max(1,a.height>>H);q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?t.texImage3D(q,H,xe,Q,ue,a.depth,0,de,ee,null):t.texImage2D(q,H,xe,Q,ue,0,de,ee,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),at(a)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,q,K.__webglTexture,0,S(a)):(q===e.TEXTURE_2D||q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,q,K.__webglTexture,H),t.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(u,a,R){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const W=a.depthTexture,q=W&&W.isDepthTexture?W.type:null,H=T(a.stencilBuffer,q),de=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;at(a)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,S(a),H,a.width,a.height):R?e.renderbufferStorageMultisample(e.RENDERBUFFER,S(a),H,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,H,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,u)}else{const W=a.textures;for(let q=0;q<W.length;q++){const H=W[q],de=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),xe=b(H.internalFormat,de,ee,H.colorSpace);at(a)?h.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,S(a),xe,a.width,a.height):R?e.renderbufferStorageMultisample(e.RENDERBUFFER,S(a),xe,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,xe,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(u,a,R){const W=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=i.get(a.depthTexture);if(q.__renderTarget=a,(!q.__webglTexture||a.depthTexture.image.width!==a.width||a.depthTexture.image.height!==a.height)&&(a.depthTexture.image.width=a.width,a.depthTexture.image.height=a.height,a.depthTexture.needsUpdate=!0),W){if(q.__webglInit===void 0&&(q.__webglInit=!0,a.depthTexture.addEventListener("dispose",U)),q.__webglTexture===void 0){q.__webglTexture=e.createTexture(),t.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture),he(e.TEXTURE_CUBE_MAP,a.depthTexture);const Re=r.convert(a.depthTexture.format),K=r.convert(a.depthTexture.type);let Q;a.depthTexture.format===jt?Q=e.DEPTH_COMPONENT24:a.depthTexture.format===Zt&&(Q=e.DEPTH24_STENCIL8);for(let ue=0;ue<6;ue++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Q,a.width,a.height,0,Re,K,null)}}else Y(a.depthTexture,0);const H=q.__webglTexture,de=S(a),ee=W?e.TEXTURE_CUBE_MAP_POSITIVE_X+R:e.TEXTURE_2D,xe=a.depthTexture.format===Zt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===jt)at(a)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,H,0,de):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,H,0);else if(a.depthTexture.format===Zt)at(a)?h.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,xe,ee,H,0,de):e.framebufferTexture2D(e.FRAMEBUFFER,xe,ee,H,0);else throw new Error("Unknown depthTexture format")}function be(u){const a=i.get(u),R=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const W=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),W){const q=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,W.removeEventListener("dispose",q)};W.addEventListener("dispose",q),a.__depthDisposeCallback=q}a.__boundDepthTexture=W}if(u.depthTexture&&!a.__autoAllocateDepthBuffer)if(R)for(let W=0;W<6;W++)Te(a.__webglFramebuffer[W],u,W);else{const W=u.texture.mipmaps;W&&W.length>0?Te(a.__webglFramebuffer[0],u,0):Te(a.__webglFramebuffer,u,0)}else if(R){a.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[W]),a.__webglDepthbuffer[W]===void 0)a.__webglDepthbuffer[W]=e.createRenderbuffer(),Le(a.__webglDepthbuffer[W],u,!1);else{const q=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=a.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,H)}}else{const W=u.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),Le(a.__webglDepthbuffer,u,!1);else{const q=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,q,e.RENDERBUFFER,H)}}t.bindFramebuffer(e.FRAMEBUFFER,null)}function st(u,a,R){const W=i.get(u);a!==void 0&&ne(W.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),R!==void 0&&be(u)}function Fe(u){const a=u.texture,R=i.get(u),W=i.get(a);u.addEventListener("dispose",N);const q=u.textures,H=u.isWebGLCubeRenderTarget===!0,de=q.length>1;if(de||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=a.version,c.memory.textures++),H){R.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(a.mipmaps&&a.mipmaps.length>0){R.__webglFramebuffer[ee]=[];for(let xe=0;xe<a.mipmaps.length;xe++)R.__webglFramebuffer[ee][xe]=e.createFramebuffer()}else R.__webglFramebuffer[ee]=e.createFramebuffer()}else{if(a.mipmaps&&a.mipmaps.length>0){R.__webglFramebuffer=[];for(let ee=0;ee<a.mipmaps.length;ee++)R.__webglFramebuffer[ee]=e.createFramebuffer()}else R.__webglFramebuffer=e.createFramebuffer();if(de)for(let ee=0,xe=q.length;ee<xe;ee++){const Re=i.get(q[ee]);Re.__webglTexture===void 0&&(Re.__webglTexture=e.createTexture(),c.memory.textures++)}if(u.samples>0&&at(u)===!1){R.__webglMultisampledFramebuffer=e.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let ee=0;ee<q.length;ee++){const xe=q[ee];R.__webglColorRenderbuffer[ee]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,R.__webglColorRenderbuffer[ee]);const Re=r.convert(xe.format,xe.colorSpace),K=r.convert(xe.type),Q=b(xe.internalFormat,Re,K,xe.colorSpace,u.isXRRenderTarget===!0),ue=S(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,Q,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ee,e.RENDERBUFFER,R.__webglColorRenderbuffer[ee])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(R.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(R.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(H){t.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),he(e.TEXTURE_CUBE_MAP,a);for(let ee=0;ee<6;ee++)if(a.mipmaps&&a.mipmaps.length>0)for(let xe=0;xe<a.mipmaps.length;xe++)ne(R.__webglFramebuffer[ee][xe],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,xe);else ne(R.__webglFramebuffer[ee],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);f(a)&&o(e.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let ee=0,xe=q.length;ee<xe;ee++){const Re=q[ee],K=i.get(Re);let Q=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(Q=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Q,K.__webglTexture),he(Q,Re),ne(R.__webglFramebuffer,u,Re,e.COLOR_ATTACHMENT0+ee,Q,0),f(Re)&&o(Q)}t.unbindTexture()}else{let ee=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(ee=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(ee,W.__webglTexture),he(ee,a),a.mipmaps&&a.mipmaps.length>0)for(let xe=0;xe<a.mipmaps.length;xe++)ne(R.__webglFramebuffer[xe],u,a,e.COLOR_ATTACHMENT0,ee,xe);else ne(R.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,ee,0);f(a)&&o(ee),t.unbindTexture()}u.depthBuffer&&be(u)}function He(u){const a=u.textures;for(let R=0,W=a.length;R<W;R++){const q=a[R];if(f(q)){const H=v(u),de=i.get(q).__webglTexture;t.bindTexture(H,de),o(H),t.unbindTexture()}}}const ze=[],De=[];function tt(u){if(u.samples>0){if(at(u)===!1){const a=u.textures,R=u.width,W=u.height;let q=e.COLOR_BUFFER_BIT;const H=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=i.get(u),ee=a.length>1;if(ee)for(let Re=0;Re<a.length;Re++)t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);const xe=u.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Re=0;Re<a.length;Re++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(q|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(q|=e.STENCIL_BUFFER_BIT)),ee){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,de.__webglColorRenderbuffer[Re]);const K=i.get(a[Re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,K,0)}e.blitFramebuffer(0,0,R,W,0,0,R,W,q,e.NEAREST),C===!0&&(ze.length=0,De.length=0,ze.push(e.COLOR_ATTACHMENT0+Re),u.depthBuffer&&u.resolveDepthBuffer===!1&&(ze.push(H),De.push(H),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,De)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ee)for(let Re=0;Re<a.length;Re++){t.bindFramebuffer(e.FRAMEBUFFER,de.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,de.__webglColorRenderbuffer[Re]);const K=i.get(a[Re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,de.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,K,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.resolveDepthBuffer===!1&&C){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function S(u){return Math.min(l.maxSamples,u.samples)}function at(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function Ge(u){const a=c.render.frame;A.get(u)!==a&&(A.set(u,a),u.update())}function qe(u,a){const R=u.colorSpace,W=u.format,q=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||R!==bn&&R!==Kt&&(it.getTransfer(R)===$e?(W!==Lt||q!==Tt)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",R)),a}function ge(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(g.width=u.naturalWidth||u.width,g.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(g.width=u.displayWidth,g.height=u.displayHeight):(g.width=u.width,g.height=u.height),g}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=Y,this.setTexture2DArray=B,this.setTexture3D=O,this.setTextureCube=ie,this.rebindTextures=st,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=He,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=at,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ud(e,n){function t(i,l=Kt){let r;const c=it.getTransfer(l);if(i===Tt)return e.UNSIGNED_BYTE;if(i===ba)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return e.UNSIGNED_SHORT_5_5_5_1;if(i===zr)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Xr)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yr)return e.BYTE;if(i===qr)return e.SHORT;if(i===Rn)return e.UNSIGNED_SHORT;if(i===Ua)return e.INT;if(i===kt)return e.UNSIGNED_INT;if(i===Nt)return e.FLOAT;if(i===Ft)return e.HALF_FLOAT;if(i===Kr)return e.ALPHA;if(i===$r)return e.RGB;if(i===Lt)return e.RGBA;if(i===jt)return e.DEPTH_COMPONENT;if(i===Zt)return e.DEPTH_STENCIL;if(i===Zr)return e.RED;if(i===Ra)return e.RED_INTEGER;if(i===un)return e.RG;if(i===Aa)return e.RG_INTEGER;if(i===Ta)return e.RGBA_INTEGER;if(i===Nn||i===yn||i===Fn||i===On)if(c===$e)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fn)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===On)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yn)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fn)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===On)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===di||i===ui||i===pi||i===hi)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===di)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ui)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pi)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hi)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mi||i===_i||i===gi||i===vi||i===Si||i===Ei||i===xi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mi||i===_i)return c===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===gi)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vi)return r.COMPRESSED_R11_EAC;if(i===Si)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ei)return r.COMPRESSED_RG11_EAC;if(i===xi)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Mi||i===Ti||i===Ai||i===Ri||i===bi||i===Ci||i===Pi||i===Li||i===Ui||i===Di||i===wi||i===Ii||i===Ni||i===yi)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mi)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ti)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ai)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ri)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bi)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ci)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pi)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Li)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ui)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Di)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wi)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ii)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ni)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yi)return c===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fi||i===Oi||i===Bi)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===Fi)return c===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oi)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bi)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gi||i===Hi||i===Vi||i===Wi)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gi)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hi)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vi)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wi)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const pd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class md{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Pa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new Dt({vertexShader:pd,fragmentShader:hd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new La(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _d extends cr{constructor(n,t){super();const i=this;let l=null,r=1,c=null,h="local-floor",C=1,g=null,A=null,M=null,p=null,_=null,E=null;const D=typeof XRWebGLBinding<"u",f=new md,o={},v=t.getContextAttributes();let b=null,T=null;const F=[],U=[],N=new mt;let d=null;const m=new En;m.viewport=new pt;const $=new En;$.viewport=new pt;const L=[m,$],V=new fr;let z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=F[X];return j===void 0&&(j=new wn,F[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=F[X];return j===void 0&&(j=new wn,F[X]=j),j.getGripSpace()},this.getHand=function(X){let j=F[X];return j===void 0&&(j=new wn,F[X]=j),j.getHandSpace()};function Y(X){const j=U.indexOf(X.inputSource);if(j===-1)return;const ne=F[j];ne!==void 0&&(ne.update(X.inputSource,X.frame,g||c),ne.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",B),l.removeEventListener("inputsourceschange",O);for(let X=0;X<F.length;X++){const j=U[X];j!==null&&(U[X]=null,F[X].disconnect(j))}z=null,k=null,f.reset();for(const X in o)delete o[X];n.setRenderTarget(b),_=null,p=null,M=null,l=null,T=null,je.stop(),i.isPresenting=!1,n.setPixelRatio(d),n.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){h=X,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||c},this.setReferenceSpace=function(X){g=X},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return M===null&&D&&(M=new XRWebGLBinding(l,t)),M},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(b=n.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",B),l.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),d=n.getPixelRatio(),n.getSize(N),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Le=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?Zt:jt,Le=v.stencil?dn:kt);const be={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};M=this.getBinding(),p=M.createProjectionLayer(be),l.updateRenderState({layers:[p]}),n.setPixelRatio(1),n.setSize(p.textureWidth,p.textureHeight,!1),T=new Rt(p.textureWidth,p.textureHeight,{format:Lt,type:Tt,depthTexture:new An(p.textureWidth,p.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ne={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(l,t,ne),l.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new Rt(_.framebufferWidth,_.framebufferHeight,{format:Lt,type:Tt,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(C),g=null,c=await l.requestReferenceSpace(h),je.setContext(l),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function O(X){for(let j=0;j<X.removed.length;j++){const ne=X.removed[j],Le=U.indexOf(ne);Le>=0&&(U[Le]=null,F[Le].disconnect(ne))}for(let j=0;j<X.added.length;j++){const ne=X.added[j];let Le=U.indexOf(ne);if(Le===-1){for(let be=0;be<F.length;be++)if(be>=U.length){U.push(ne),Le=be;break}else if(U[be]===null){U[be]=ne,Le=be;break}if(Le===-1)break}const Te=F[Le];Te&&Te.connect(ne)}}const ie=new Ne,ae=new Ne;function Me(X,j,ne){ie.setFromMatrixPosition(j.matrixWorld),ae.setFromMatrixPosition(ne.matrixWorld);const Le=ie.distanceTo(ae),Te=j.projectionMatrix.elements,be=ne.projectionMatrix.elements,st=Te[14]/(Te[10]-1),Fe=Te[14]/(Te[10]+1),He=(Te[9]+1)/Te[5],ze=(Te[9]-1)/Te[5],De=(Te[8]-1)/Te[0],tt=(be[8]+1)/be[0],S=st*De,at=st*tt,Ge=Le/(-De+tt),qe=Ge*-De;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(qe),X.translateZ(Ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Te[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const ge=st+Ge,u=Fe+Ge,a=S-qe,R=at+(Le-qe),W=He*Fe/u*ge,q=ze*Fe/u*ge;X.projectionMatrix.makePerspective(a,R,W,q,ge,u),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ae(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;let j=X.near,ne=X.far;f.texture!==null&&(f.depthNear>0&&(j=f.depthNear),f.depthFar>0&&(ne=f.depthFar)),V.near=$.near=m.near=j,V.far=$.far=m.far=ne,(z!==V.near||k!==V.far)&&(l.updateRenderState({depthNear:V.near,depthFar:V.far}),z=V.near,k=V.far),V.layers.mask=X.layers.mask|6,m.layers.mask=V.layers.mask&-5,$.layers.mask=V.layers.mask&-3;const Le=X.parent,Te=V.cameras;Ae(V,Le);for(let be=0;be<Te.length;be++)Ae(Te[be],Le);Te.length===2?Me(V,m,$):V.projectionMatrix.copy(m.projectionMatrix),he(X,V,Le)};function he(X,j,ne){ne===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ne.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=dr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(p===null&&_===null))return C},this.setFoveation=function(X){C=X,p!==null&&(p.fixedFoveation=X),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(X){return o[X]};let ye=null;function Je(X,j){if(A=j.getViewerPose(g||c),E=j,A!==null){const ne=A.views;_!==null&&(n.setRenderTargetFramebuffer(T,_.framebuffer),n.setRenderTarget(T));let Le=!1;ne.length!==V.cameras.length&&(V.cameras.length=0,Le=!0);for(let Fe=0;Fe<ne.length;Fe++){const He=ne[Fe];let ze=null;if(_!==null)ze=_.getViewport(He);else{const tt=M.getViewSubImage(p,He);ze=tt.viewport,Fe===0&&(n.setRenderTargetTextures(T,tt.colorTexture,tt.depthStencilTexture),n.setRenderTarget(T))}let De=L[Fe];De===void 0&&(De=new En,De.layers.enable(Fe),De.viewport=new pt,L[Fe]=De),De.matrix.fromArray(He.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(He.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(ze.x,ze.y,ze.width,ze.height),Fe===0&&(V.matrix.copy(De.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Le===!0&&V.cameras.push(De)}const Te=l.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){M=i.getBinding();const Fe=M.getDepthInformation(ne[0]);Fe&&Fe.isValid&&Fe.texture&&f.init(Fe,l.renderState)}if(Te&&Te.includes("camera-access")&&D){n.state.unbindTexture(),M=i.getBinding();for(let Fe=0;Fe<ne.length;Fe++){const He=ne[Fe].camera;if(He){let ze=o[He];ze||(ze=new Pa,o[He]=ze);const De=M.getCameraImage(He);ze.sourceTexture=De}}}}for(let ne=0;ne<F.length;ne++){const Le=U[ne],Te=F[ne];Le!==null&&Te!==void 0&&Te.update(Le,j,g||c)}ye&&ye(X,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),E=null}const je=new ka;je.setAnimationLoop(Je),this.setAnimationLoop=function(X){ye=X},this.dispose=function(){}}}const Ht=new Ia,gd=new Jt;function vd(e,n){function t(f,o){f.matrixAutoUpdate===!0&&f.updateMatrix(),o.value.copy(f.matrix)}function i(f,o){o.color.getRGB(f.fogColor.value,wa(e)),o.isFog?(f.fogNear.value=o.near,f.fogFar.value=o.far):o.isFogExp2&&(f.fogDensity.value=o.density)}function l(f,o,v,b,T){o.isMeshBasicMaterial?r(f,o):o.isMeshLambertMaterial?(r(f,o),o.envMap&&(f.envMapIntensity.value=o.envMapIntensity)):o.isMeshToonMaterial?(r(f,o),M(f,o)):o.isMeshPhongMaterial?(r(f,o),A(f,o),o.envMap&&(f.envMapIntensity.value=o.envMapIntensity)):o.isMeshStandardMaterial?(r(f,o),p(f,o),o.isMeshPhysicalMaterial&&_(f,o,T)):o.isMeshMatcapMaterial?(r(f,o),E(f,o)):o.isMeshDepthMaterial?r(f,o):o.isMeshDistanceMaterial?(r(f,o),D(f,o)):o.isMeshNormalMaterial?r(f,o):o.isLineBasicMaterial?(c(f,o),o.isLineDashedMaterial&&h(f,o)):o.isPointsMaterial?C(f,o,v,b):o.isSpriteMaterial?g(f,o):o.isShadowMaterial?(f.color.value.copy(o.color),f.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(f,o){f.opacity.value=o.opacity,o.color&&f.diffuse.value.copy(o.color),o.emissive&&f.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.bumpMap&&(f.bumpMap.value=o.bumpMap,t(o.bumpMap,f.bumpMapTransform),f.bumpScale.value=o.bumpScale,o.side===ht&&(f.bumpScale.value*=-1)),o.normalMap&&(f.normalMap.value=o.normalMap,t(o.normalMap,f.normalMapTransform),f.normalScale.value.copy(o.normalScale),o.side===ht&&f.normalScale.value.negate()),o.displacementMap&&(f.displacementMap.value=o.displacementMap,t(o.displacementMap,f.displacementMapTransform),f.displacementScale.value=o.displacementScale,f.displacementBias.value=o.displacementBias),o.emissiveMap&&(f.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,f.emissiveMapTransform)),o.specularMap&&(f.specularMap.value=o.specularMap,t(o.specularMap,f.specularMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest);const v=n.get(o),b=v.envMap,T=v.envMapRotation;b&&(f.envMap.value=b,Ht.copy(T),Ht.x*=-1,Ht.y*=-1,Ht.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ht.y*=-1,Ht.z*=-1),f.envMapRotation.value.setFromMatrix4(gd.makeRotationFromEuler(Ht)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=o.reflectivity,f.ior.value=o.ior,f.refractionRatio.value=o.refractionRatio),o.lightMap&&(f.lightMap.value=o.lightMap,f.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,f.lightMapTransform)),o.aoMap&&(f.aoMap.value=o.aoMap,f.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,f.aoMapTransform))}function c(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform))}function h(f,o){f.dashSize.value=o.dashSize,f.totalSize.value=o.dashSize+o.gapSize,f.scale.value=o.scale}function C(f,o,v,b){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.size.value=o.size*v,f.scale.value=b*.5,o.map&&(f.map.value=o.map,t(o.map,f.uvTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function g(f,o){f.diffuse.value.copy(o.color),f.opacity.value=o.opacity,f.rotation.value=o.rotation,o.map&&(f.map.value=o.map,t(o.map,f.mapTransform)),o.alphaMap&&(f.alphaMap.value=o.alphaMap,t(o.alphaMap,f.alphaMapTransform)),o.alphaTest>0&&(f.alphaTest.value=o.alphaTest)}function A(f,o){f.specular.value.copy(o.specular),f.shininess.value=Math.max(o.shininess,1e-4)}function M(f,o){o.gradientMap&&(f.gradientMap.value=o.gradientMap)}function p(f,o){f.metalness.value=o.metalness,o.metalnessMap&&(f.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,f.metalnessMapTransform)),f.roughness.value=o.roughness,o.roughnessMap&&(f.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,f.roughnessMapTransform)),o.envMap&&(f.envMapIntensity.value=o.envMapIntensity)}function _(f,o,v){f.ior.value=o.ior,o.sheen>0&&(f.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),f.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(f.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,f.sheenColorMapTransform)),o.sheenRoughnessMap&&(f.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,f.sheenRoughnessMapTransform))),o.clearcoat>0&&(f.clearcoat.value=o.clearcoat,f.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(f.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,f.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(f.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===ht&&f.clearcoatNormalScale.value.negate())),o.dispersion>0&&(f.dispersion.value=o.dispersion),o.iridescence>0&&(f.iridescence.value=o.iridescence,f.iridescenceIOR.value=o.iridescenceIOR,f.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(f.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,f.iridescenceMapTransform)),o.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),o.transmission>0&&(f.transmission.value=o.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),o.transmissionMap&&(f.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,f.transmissionMapTransform)),f.thickness.value=o.thickness,o.thicknessMap&&(f.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=o.attenuationDistance,f.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(f.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(f.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=o.specularIntensity,f.specularColor.value.copy(o.specularColor),o.specularColorMap&&(f.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,f.specularColorMapTransform)),o.specularIntensityMap&&(f.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,f.specularIntensityMapTransform))}function E(f,o){o.matcap&&(f.matcap.value=o.matcap)}function D(f,o){const v=n.get(o).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function Sd(e,n,t,i){let l={},r={},c=[];const h=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function C(v,b){const T=b.program;i.uniformBlockBinding(v,T)}function g(v,b){let T=l[v.id];T===void 0&&(E(v),T=A(v),l[v.id]=T,v.addEventListener("dispose",f));const F=b.program;i.updateUBOMapping(v,F);const U=n.render.frame;r[v.id]!==U&&(p(v),r[v.id]=U)}function A(v){const b=M();v.__bindingPointIndex=b;const T=e.createBuffer(),F=v.__size,U=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,F,U),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,b,T),T}function M(){for(let v=0;v<h;v++)if(c.indexOf(v)===-1)return c.push(v),v;return Ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const b=l[v.id],T=v.uniforms,F=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let U=0,N=T.length;U<N;U++){const d=Array.isArray(T[U])?T[U]:[T[U]];for(let m=0,$=d.length;m<$;m++){const L=d[m];if(_(L,U,m,F)===!0){const V=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let Y=0;Y<z.length;Y++){const B=z[Y],O=D(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,e.bufferSubData(e.UNIFORM_BUFFER,V+k,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,k),k+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,V,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(v,b,T,F){const U=v.value,N=b+"_"+T;if(F[N]===void 0)return typeof U=="number"||typeof U=="boolean"?F[N]=U:F[N]=U.clone(),!0;{const d=F[N];if(typeof U=="number"||typeof U=="boolean"){if(d!==U)return F[N]=U,!0}else if(d.equals(U)===!1)return d.copy(U),!0}return!1}function E(v){const b=v.uniforms;let T=0;const F=16;for(let N=0,d=b.length;N<d;N++){const m=Array.isArray(b[N])?b[N]:[b[N]];for(let $=0,L=m.length;$<L;$++){const V=m[$],z=Array.isArray(V.value)?V.value:[V.value];for(let k=0,Y=z.length;k<Y;k++){const B=z[k],O=D(B),ie=T%F,ae=ie%O.boundary,Me=ie+ae;T+=ae,Me!==0&&F-Me<O.storage&&(T+=F-Me),V.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=O.storage}}}const U=T%F;return U>0&&(T+=F-U),v.__size=T,v.__cache={},this}function D(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ye("WebGLRenderer: Unsupported uniform value type.",v),b}function f(v){const b=v.target;b.removeEventListener("dispose",f);const T=c.indexOf(b.__bindingPointIndex);c.splice(T,1),e.deleteBuffer(l[b.id]),delete l[b.id],delete r[b.id]}function o(){for(const v in l)e.deleteBuffer(l[v]);c=[],l={},r={}}return{bind:C,update:g,dispose:o}}const Ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xt=null;function xd(){return xt===null&&(xt=new ur(Ed,16,16,un,Ft),xt.name="DFG_LUT",xt.minFilter=gt,xt.magFilter=gt,xt.wrapS=Yn,xt.wrapT=Yn,xt.generateMipmaps=!1,xt.needsUpdate=!0),xt}class Td{constructor(n={}){const{canvas:t=ar(),context:i=null,depth:l=!0,stencil:r=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:C=!0,preserveDrawingBuffer:g=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:p=!1,outputBufferType:_=Tt}=n;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=c;const D=_,f=new Set([Ta,Aa,Ra]),o=new Set([Tt,kt,Rn,dn,ba,Ca]),v=new Uint32Array(4),b=new Int32Array(4);let T=null,F=null;const U=[],N=[];let d=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=At,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const m=this;let $=!1;this._outputColorSpace=rr;let L=0,V=0,z=null,k=-1,Y=null;const B=new pt,O=new pt;let ie=null;const ae=new Qe(0);let Me=0,Ae=t.width,he=t.height,ye=1,Je=null,je=null;const X=new pt(0,0,Ae,he),j=new pt(0,0,Ae,he);let ne=!1;const Le=new xa;let Te=!1,be=!1;const st=new Jt,Fe=new Ne,He=new pt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function tt(){return z===null?ye:1}let S=i;function at(s,P){return t.getContext(s,P)}try{const s={alpha:!0,depth:l,stencil:r,antialias:h,premultipliedAlpha:C,preserveDrawingBuffer:g,powerPreference:A,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${or}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),S===null){const P="webgl2";if(S=at(P,s),S===null)throw at(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(s){throw Ze("WebGLRenderer: "+s.message),s}let Ge,qe,ge,u,a,R,W,q,H,de,ee,xe,Re,K,Q,ue,me,le,we,x,te,J,fe;function Z(){Ge=new xc(S),Ge.init(),te=new ud(S,Ge),qe=new pc(S,Ge,n,te),ge=new fd(S,Ge),qe.reversedDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),u=new Ac(S),a=new Zf,R=new dd(S,Ge,ge,a,qe,te,u),W=new Ec(m),q=new Lo(S),J=new dc(S,q),H=new Mc(S,q,u,J),de=new bc(S,H,q,J,u),le=new Rc(S,qe,R),Q=new hc(a),ee=new $f(m,W,Ge,qe,J,Q),xe=new vd(m,a),Re=new Jf,K=new ad(Ge),me=new fc(m,W,ge,de,E,C),ue=new cd(m,de,qe),fe=new Sd(S,u,qe,ge),we=new uc(S,Ge,u),x=new Tc(S,Ge,u),u.programs=ee.programs,m.capabilities=qe,m.extensions=Ge,m.properties=a,m.renderLists=Re,m.shadowMap=ue,m.state=ge,m.info=u}Z(),D!==Tt&&(d=new Pc(D,t.width,t.height,l,r));const G=new _d(m,S);this.xr=G,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const s=Ge.get("WEBGL_lose_context");s&&s.loseContext()},this.forceContextRestore=function(){const s=Ge.get("WEBGL_lose_context");s&&s.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(s){s!==void 0&&(ye=s,this.setSize(Ae,he,!1))},this.getSize=function(s){return s.set(Ae,he)},this.setSize=function(s,P,y=!0){if(G.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=s,he=P,t.width=Math.floor(s*ye),t.height=Math.floor(P*ye),y===!0&&(t.style.width=s+"px",t.style.height=P+"px"),d!==null&&d.setSize(t.width,t.height),this.setViewport(0,0,s,P)},this.getDrawingBufferSize=function(s){return s.set(Ae*ye,he*ye).floor()},this.setDrawingBufferSize=function(s,P,y){Ae=s,he=P,ye=y,t.width=Math.floor(s*y),t.height=Math.floor(P*y),this.setViewport(0,0,s,P)},this.setEffects=function(s){if(D===Tt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(s){for(let P=0;P<s.length;P++)if(s[P].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}d.setEffects(s||[])},this.getCurrentViewport=function(s){return s.copy(B)},this.getViewport=function(s){return s.copy(X)},this.setViewport=function(s,P,y,I){s.isVector4?X.set(s.x,s.y,s.z,s.w):X.set(s,P,y,I),ge.viewport(B.copy(X).multiplyScalar(ye).round())},this.getScissor=function(s){return s.copy(j)},this.setScissor=function(s,P,y,I){s.isVector4?j.set(s.x,s.y,s.z,s.w):j.set(s,P,y,I),ge.scissor(O.copy(j).multiplyScalar(ye).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(s){ge.setScissorTest(ne=s)},this.setOpaqueSort=function(s){Je=s},this.setTransparentSort=function(s){je=s},this.getClearColor=function(s){return s.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(s=!0,P=!0,y=!0){let I=0;if(s){let w=!1;if(z!==null){const oe=z.texture.format;w=f.has(oe)}if(w){const oe=z.texture.type,ce=o.has(oe),se=me.getClearColor(),_e=me.getClearAlpha(),Se=se.r,Pe=se.g,Ie=se.b;ce?(v[0]=Se,v[1]=Pe,v[2]=Ie,v[3]=_e,S.clearBufferuiv(S.COLOR,0,v)):(b[0]=Se,b[1]=Pe,b[2]=Ie,b[3]=_e,S.clearBufferiv(S.COLOR,0,b))}else I|=S.COLOR_BUFFER_BIT}P&&(I|=S.DEPTH_BUFFER_BIT),y&&(I|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&S.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),me.dispose(),Re.dispose(),K.dispose(),a.dispose(),W.dispose(),de.dispose(),J.dispose(),fe.dispose(),ee.dispose(),G.dispose(),G.removeEventListener("sessionstart",jn),G.removeEventListener("sessionend",ei),Ot.stop()};function pe(s){s.preventDefault(),si("WebGLRenderer: Context Lost."),$=!0}function Ce(){si("WebGLRenderer: Context Restored."),$=!1;const s=u.autoReset,P=ue.enabled,y=ue.autoUpdate,I=ue.needsUpdate,w=ue.type;Z(),u.autoReset=s,ue.enabled=P,ue.autoUpdate=y,ue.needsUpdate=I,ue.type=w}function Ke(s){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",s.statusMessage)}function Ve(s){const P=s.target;P.removeEventListener("dispose",Ve),bt(P)}function bt(s){Ct(s),a.remove(s)}function Ct(s){const P=a.get(s).programs;P!==void 0&&(P.forEach(function(y){ee.releaseProgram(y)}),s.isShaderMaterial&&ee.releaseShaderCache(s))}this.renderBufferDirect=function(s,P,y,I,w,oe){P===null&&(P=ze);const ce=w.isMesh&&w.matrixWorld.determinant()<0,se=Qa(s,P,y,I,w);ge.setMaterial(I,ce);let _e=y.index,Se=1;if(I.wireframe===!0){if(_e=H.getWireframeAttribute(y),_e===void 0)return;Se=2}const Pe=y.drawRange,Ie=y.attributes.position;let Ee=Pe.start*Se,We=(Pe.start+Pe.count)*Se;oe!==null&&(Ee=Math.max(Ee,oe.start*Se),We=Math.min(We,(oe.start+oe.count)*Se)),_e!==null?(Ee=Math.max(Ee,0),We=Math.min(We,_e.count)):Ie!=null&&(Ee=Math.max(Ee,0),We=Math.min(We,Ie.count));const nt=We-Ee;if(nt<0||nt===1/0)return;J.setup(w,I,se,y,_e);let et,ke=we;if(_e!==null&&(et=q.get(_e),ke=x,ke.setIndex(et)),w.isMesh)I.wireframe===!0?(ge.setLineWidth(I.wireframeLinewidth*tt()),ke.setMode(S.LINES)):ke.setMode(S.TRIANGLES);else if(w.isLine){let ft=I.linewidth;ft===void 0&&(ft=1),ge.setLineWidth(ft*tt()),w.isLineSegments?ke.setMode(S.LINES):w.isLineLoop?ke.setMode(S.LINE_LOOP):ke.setMode(S.LINE_STRIP)}else w.isPoints?ke.setMode(S.POINTS):w.isSprite&&ke.setMode(S.TRIANGLES);if(w.isBatchedMesh)if(w._multiDrawInstances!==null)Ma("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ke.renderMultiDrawInstances(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount,w._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))ke.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const ft=w._multiDrawStarts,ve=w._multiDrawCounts,_t=w._multiDrawCount,Oe=_e?q.get(_e).bytesPerElement:1,St=a.get(I).currentProgram.getUniforms();for(let Et=0;Et<_t;Et++)St.setValue(S,"_gl_DrawID",Et),ke.render(ft[Et]/Oe,ve[Et])}else if(w.isInstancedMesh)ke.renderInstances(Ee,nt,w.count);else if(y.isInstancedBufferGeometry){const ft=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,ve=Math.min(y.instanceCount,ft);ke.renderInstances(Ee,nt,ve)}else ke.render(Ee,nt)};function Jn(s,P,y){s.transparent===!0&&s.side===Pt&&s.forceSinglePass===!1?(s.side=ht,s.needsUpdate=!0,_n(s,P,y),s.side=fn,s.needsUpdate=!0,_n(s,P,y),s.side=Pt):_n(s,P,y)}this.compile=function(s,P,y=null){y===null&&(y=s),F=K.get(y),F.init(P),N.push(F),y.traverseVisible(function(w){w.isLight&&w.layers.test(P.layers)&&(F.pushLight(w),w.castShadow&&F.pushShadow(w))}),s!==y&&s.traverseVisible(function(w){w.isLight&&w.layers.test(P.layers)&&(F.pushLight(w),w.castShadow&&F.pushShadow(w))}),F.setupLights();const I=new Set;return s.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const oe=w.material;if(oe)if(Array.isArray(oe))for(let ce=0;ce<oe.length;ce++){const se=oe[ce];Jn(se,y,w),I.add(se)}else Jn(oe,y,w),I.add(oe)}),F=N.pop(),I},this.compileAsync=function(s,P,y=null){const I=this.compile(s,P,y);return new Promise(w=>{function oe(){if(I.forEach(function(ce){a.get(ce).currentProgram.isReady()&&I.delete(ce)}),I.size===0){w(s);return}setTimeout(oe,10)}Ge.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Un=null;function Za(s){Un&&Un(s)}function jn(){Ot.stop()}function ei(){Ot.start()}const Ot=new ka;Ot.setAnimationLoop(Za),typeof self<"u"&&Ot.setContext(self),this.setAnimationLoop=function(s){Un=s,G.setAnimationLoop(s),s===null?Ot.stop():Ot.start()},G.addEventListener("sessionstart",jn),G.addEventListener("sessionend",ei),this.render=function(s,P){if(P!==void 0&&P.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;const y=G.enabled===!0&&G.isPresenting===!0,I=d!==null&&(z===null||y)&&d.begin(m,z);if(s.matrixWorldAutoUpdate===!0&&s.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(d===null||d.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(P),P=G.getCamera()),s.isScene===!0&&s.onBeforeRender(m,s,P,z),F=K.get(s,N.length),F.init(P),N.push(F),st.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Le.setFromProjectionMatrix(st,li,P.reversedDepth),be=this.localClippingEnabled,Te=Q.init(this.clippingPlanes,be),T=Re.get(s,U.length),T.init(),U.push(T),G.enabled===!0&&G.isPresenting===!0){const ce=m.xr.getDepthSensingMesh();ce!==null&&Dn(ce,P,-1/0,m.sortObjects)}Dn(s,P,0,m.sortObjects),T.finish(),m.sortObjects===!0&&T.sort(Je,je),De=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,De&&me.addToRenderList(T,s),this.info.render.frame++,Te===!0&&Q.beginShadows();const w=F.state.shadowsArray;if(ue.render(w,s,P),Te===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset(),(I&&d.hasRenderPass())===!1){const ce=T.opaque,se=T.transmissive;if(F.setupLights(),P.isArrayCamera){const _e=P.cameras;if(se.length>0)for(let Se=0,Pe=_e.length;Se<Pe;Se++){const Ie=_e[Se];ni(ce,se,s,Ie)}De&&me.render(s);for(let Se=0,Pe=_e.length;Se<Pe;Se++){const Ie=_e[Se];ti(T,s,Ie,Ie.viewport)}}else se.length>0&&ni(ce,se,s,P),De&&me.render(s),ti(T,s,P)}z!==null&&V===0&&(R.updateMultisampleRenderTarget(z),R.updateRenderTargetMipmap(z)),I&&d.end(m),s.isScene===!0&&s.onAfterRender(m,s,P),J.resetDefaultState(),k=-1,Y=null,N.pop(),N.length>0?(F=N[N.length-1],Te===!0&&Q.setGlobalState(m.clippingPlanes,F.state.camera)):F=null,U.pop(),U.length>0?T=U[U.length-1]:T=null};function Dn(s,P,y,I){if(s.visible===!1)return;if(s.layers.test(P.layers)){if(s.isGroup)y=s.renderOrder;else if(s.isLOD)s.autoUpdate===!0&&s.update(P);else if(s.isLight)F.pushLight(s),s.castShadow&&F.pushShadow(s);else if(s.isSprite){if(!s.frustumCulled||Le.intersectsSprite(s)){I&&He.setFromMatrixPosition(s.matrixWorld).applyMatrix4(st);const ce=de.update(s),se=s.material;se.visible&&T.push(s,ce,se,y,He.z,null)}}else if((s.isMesh||s.isLine||s.isPoints)&&(!s.frustumCulled||Le.intersectsObject(s))){const ce=de.update(s),se=s.material;if(I&&(s.boundingSphere!==void 0?(s.boundingSphere===null&&s.computeBoundingSphere(),He.copy(s.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),He.copy(ce.boundingSphere.center)),He.applyMatrix4(s.matrixWorld).applyMatrix4(st)),Array.isArray(se)){const _e=ce.groups;for(let Se=0,Pe=_e.length;Se<Pe;Se++){const Ie=_e[Se],Ee=se[Ie.materialIndex];Ee&&Ee.visible&&T.push(s,ce,Ee,y,He.z,Ie)}}else se.visible&&T.push(s,ce,se,y,He.z,null)}}const oe=s.children;for(let ce=0,se=oe.length;ce<se;ce++)Dn(oe[ce],P,y,I)}function ti(s,P,y,I){const{opaque:w,transmissive:oe,transparent:ce}=s;F.setupLightsView(y),Te===!0&&Q.setGlobalState(m.clippingPlanes,y),I&&ge.viewport(B.copy(I)),w.length>0&&mn(w,P,y),oe.length>0&&mn(oe,P,y),ce.length>0&&mn(ce,P,y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ni(s,P,y,I){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[I.id]===void 0){const Ee=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[I.id]=new Rt(1,1,{generateMipmaps:!0,type:Ee?Ft:Tt,minFilter:$t,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace})}const oe=F.state.transmissionRenderTarget[I.id],ce=I.viewport||B;oe.setSize(ce.z*m.transmissionResolutionScale,ce.w*m.transmissionResolutionScale);const se=m.getRenderTarget(),_e=m.getActiveCubeFace(),Se=m.getActiveMipmapLevel();m.setRenderTarget(oe),m.getClearColor(ae),Me=m.getClearAlpha(),Me<1&&m.setClearColor(16777215,.5),m.clear(),De&&me.render(y);const Pe=m.toneMapping;m.toneMapping=At;const Ie=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),F.setupLightsView(I),Te===!0&&Q.setGlobalState(m.clippingPlanes,I),mn(s,y,I),R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let We=0,nt=P.length;We<nt;We++){const et=P[We],{object:ke,geometry:ft,material:ve,group:_t}=et;if(ve.side===Pt&&ke.layers.test(I.layers)){const Oe=ve.side;ve.side=ht,ve.needsUpdate=!0,ii(ke,y,I,ft,ve,_t),ve.side=Oe,ve.needsUpdate=!0,Ee=!0}}Ee===!0&&(R.updateMultisampleRenderTarget(oe),R.updateRenderTargetMipmap(oe))}m.setRenderTarget(se,_e,Se),m.setClearColor(ae,Me),Ie!==void 0&&(I.viewport=Ie),m.toneMapping=Pe}function mn(s,P,y){const I=P.isScene===!0?P.overrideMaterial:null;for(let w=0,oe=s.length;w<oe;w++){const ce=s[w],{object:se,geometry:_e,group:Se}=ce;let Pe=ce.material;Pe.allowOverride===!0&&I!==null&&(Pe=I),se.layers.test(y.layers)&&ii(se,P,y,_e,Pe,Se)}}function ii(s,P,y,I,w,oe){s.onBeforeRender(m,P,y,I,w,oe),s.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,s.matrixWorld),s.normalMatrix.getNormalMatrix(s.modelViewMatrix),w.onBeforeRender(m,P,y,I,s,oe),w.transparent===!0&&w.side===Pt&&w.forceSinglePass===!1?(w.side=ht,w.needsUpdate=!0,m.renderBufferDirect(y,P,I,w,s,oe),w.side=fn,w.needsUpdate=!0,m.renderBufferDirect(y,P,I,w,s,oe),w.side=Pt):m.renderBufferDirect(y,P,I,w,s,oe),s.onAfterRender(m,P,y,I,w,oe)}function _n(s,P,y){P.isScene!==!0&&(P=ze);const I=a.get(s),w=F.state.lights,oe=F.state.shadowsArray,ce=w.state.version,se=ee.getParameters(s,w.state,oe,P,y),_e=ee.getProgramCacheKey(se);let Se=I.programs;I.environment=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?P.environment:null,I.fog=P.fog;const Pe=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap;I.envMap=W.get(s.envMap||I.environment,Pe),I.envMapRotation=I.environment!==null&&s.envMap===null?P.environmentRotation:s.envMapRotation,Se===void 0&&(s.addEventListener("dispose",Ve),Se=new Map,I.programs=Se);let Ie=Se.get(_e);if(Ie!==void 0){if(I.currentProgram===Ie&&I.lightsStateVersion===ce)return ri(s,se),Ie}else se.uniforms=ee.getUniforms(s),s.onBeforeCompile(se,m),Ie=ee.acquireProgram(se,_e),Se.set(_e,Ie),I.uniforms=se.uniforms;const Ee=I.uniforms;return(!s.isShaderMaterial&&!s.isRawShaderMaterial||s.clipping===!0)&&(Ee.clippingPlanes=Q.uniform),ri(s,se),I.needsLights=ja(s),I.lightsStateVersion=ce,I.needsLights&&(Ee.ambientLightColor.value=w.state.ambient,Ee.lightProbe.value=w.state.probe,Ee.directionalLights.value=w.state.directional,Ee.directionalLightShadows.value=w.state.directionalShadow,Ee.spotLights.value=w.state.spot,Ee.spotLightShadows.value=w.state.spotShadow,Ee.rectAreaLights.value=w.state.rectArea,Ee.ltc_1.value=w.state.rectAreaLTC1,Ee.ltc_2.value=w.state.rectAreaLTC2,Ee.pointLights.value=w.state.point,Ee.pointLightShadows.value=w.state.pointShadow,Ee.hemisphereLights.value=w.state.hemi,Ee.directionalShadowMatrix.value=w.state.directionalShadowMatrix,Ee.spotLightMatrix.value=w.state.spotLightMatrix,Ee.spotLightMap.value=w.state.spotLightMap,Ee.pointShadowMatrix.value=w.state.pointShadowMatrix),I.currentProgram=Ie,I.uniformsList=null,Ie}function ai(s){if(s.uniformsList===null){const P=s.currentProgram.getUniforms();s.uniformsList=Tn.seqWithValue(P.seq,s.uniforms)}return s.uniformsList}function ri(s,P){const y=a.get(s);y.outputColorSpace=P.outputColorSpace,y.batching=P.batching,y.batchingColor=P.batchingColor,y.instancing=P.instancing,y.instancingColor=P.instancingColor,y.instancingMorph=P.instancingMorph,y.skinning=P.skinning,y.morphTargets=P.morphTargets,y.morphNormals=P.morphNormals,y.morphColors=P.morphColors,y.morphTargetsCount=P.morphTargetsCount,y.numClippingPlanes=P.numClippingPlanes,y.numIntersection=P.numClipIntersection,y.vertexAlphas=P.vertexAlphas,y.vertexTangents=P.vertexTangents,y.toneMapping=P.toneMapping}function Qa(s,P,y,I,w){P.isScene!==!0&&(P=ze),R.resetTextureUnits();const oe=P.fog,ce=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?P.environment:null,se=z===null?m.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:bn,_e=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,Se=W.get(I.envMap||ce,_e),Pe=I.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,Ie=!!y.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),Ee=!!y.morphAttributes.position,We=!!y.morphAttributes.normal,nt=!!y.morphAttributes.color;let et=At;I.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(et=m.toneMapping);const ke=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,ft=ke!==void 0?ke.length:0,ve=a.get(I),_t=F.state.lights;if(Te===!0&&(be===!0||s!==Y)){const lt=s===Y&&I.id===k;Q.setState(I,s,lt)}let Oe=!1;I.version===ve.__version?(ve.needsLights&&ve.lightsStateVersion!==_t.state.version||ve.outputColorSpace!==se||w.isBatchedMesh&&ve.batching===!1||!w.isBatchedMesh&&ve.batching===!0||w.isBatchedMesh&&ve.batchingColor===!0&&w.colorTexture===null||w.isBatchedMesh&&ve.batchingColor===!1&&w.colorTexture!==null||w.isInstancedMesh&&ve.instancing===!1||!w.isInstancedMesh&&ve.instancing===!0||w.isSkinnedMesh&&ve.skinning===!1||!w.isSkinnedMesh&&ve.skinning===!0||w.isInstancedMesh&&ve.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&ve.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&ve.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&ve.instancingMorph===!1&&w.morphTexture!==null||ve.envMap!==Se||I.fog===!0&&ve.fog!==oe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==Q.numPlanes||ve.numIntersection!==Q.numIntersection)||ve.vertexAlphas!==Pe||ve.vertexTangents!==Ie||ve.morphTargets!==Ee||ve.morphNormals!==We||ve.morphColors!==nt||ve.toneMapping!==et||ve.morphTargetsCount!==ft)&&(Oe=!0):(Oe=!0,ve.__version=I.version);let St=ve.currentProgram;Oe===!0&&(St=_n(I,P,w));let Et=!1,Bt=!1,zt=!1;const Xe=St.getUniforms(),ct=ve.uniforms;if(ge.useProgram(St.program)&&(Et=!0,Bt=!0,zt=!0),I.id!==k&&(k=I.id,Bt=!0),Et||Y!==s){ge.buffers.depth.getReversed()&&s.reversedDepth!==!0&&(s._reversedDepth=!0,s.updateProjectionMatrix()),Xe.setValue(S,"projectionMatrix",s.projectionMatrix),Xe.setValue(S,"viewMatrix",s.matrixWorldInverse);const It=Xe.map.cameraPosition;It!==void 0&&It.setValue(S,Fe.setFromMatrixPosition(s.matrixWorld)),qe.logarithmicDepthBuffer&&Xe.setValue(S,"logDepthBufFC",2/(Math.log(s.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&Xe.setValue(S,"isOrthographic",s.isOrthographicCamera===!0),Y!==s&&(Y=s,Bt=!0,zt=!0)}if(ve.needsLights&&(_t.state.directionalShadowMap.length>0&&Xe.setValue(S,"directionalShadowMap",_t.state.directionalShadowMap,R),_t.state.spotShadowMap.length>0&&Xe.setValue(S,"spotShadowMap",_t.state.spotShadowMap,R),_t.state.pointShadowMap.length>0&&Xe.setValue(S,"pointShadowMap",_t.state.pointShadowMap,R)),w.isSkinnedMesh){Xe.setOptional(S,w,"bindMatrix"),Xe.setOptional(S,w,"bindMatrixInverse");const lt=w.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),Xe.setValue(S,"boneTexture",lt.boneTexture,R))}w.isBatchedMesh&&(Xe.setOptional(S,w,"batchingTexture"),Xe.setValue(S,"batchingTexture",w._matricesTexture,R),Xe.setOptional(S,w,"batchingIdTexture"),Xe.setValue(S,"batchingIdTexture",w._indirectTexture,R),Xe.setOptional(S,w,"batchingColorTexture"),w._colorsTexture!==null&&Xe.setValue(S,"batchingColorTexture",w._colorsTexture,R));const wt=y.morphAttributes;if((wt.position!==void 0||wt.normal!==void 0||wt.color!==void 0)&&le.update(w,y,St),(Bt||ve.receiveShadow!==w.receiveShadow)&&(ve.receiveShadow=w.receiveShadow,Xe.setValue(S,"receiveShadow",w.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&P.environment!==null&&(ct.envMapIntensity.value=P.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=xd()),Bt&&(Xe.setValue(S,"toneMappingExposure",m.toneMappingExposure),ve.needsLights&&Ja(ct,zt),oe&&I.fog===!0&&xe.refreshFogUniforms(ct,oe),xe.refreshMaterialUniforms(ct,I,ye,he,F.state.transmissionRenderTarget[s.id]),Tn.upload(S,ai(ve),ct,R)),I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(Tn.upload(S,ai(ve),ct,R),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&Xe.setValue(S,"center",w.center),Xe.setValue(S,"modelViewMatrix",w.modelViewMatrix),Xe.setValue(S,"normalMatrix",w.normalMatrix),Xe.setValue(S,"modelMatrix",w.matrixWorld),I.isShaderMaterial||I.isRawShaderMaterial){const lt=I.uniformsGroups;for(let It=0,Xt=lt.length;It<Xt;It++){const oi=lt[It];fe.update(oi,St),fe.bind(oi,St)}}return St}function Ja(s,P){s.ambientLightColor.needsUpdate=P,s.lightProbe.needsUpdate=P,s.directionalLights.needsUpdate=P,s.directionalLightShadows.needsUpdate=P,s.pointLights.needsUpdate=P,s.pointLightShadows.needsUpdate=P,s.spotLights.needsUpdate=P,s.spotLightShadows.needsUpdate=P,s.rectAreaLights.needsUpdate=P,s.hemisphereLights.needsUpdate=P}function ja(s){return s.isMeshLambertMaterial||s.isMeshToonMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isShadowMaterial||s.isShaderMaterial&&s.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(s,P,y){const I=a.get(s);I.__autoAllocateDepthBuffer=s.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),a.get(s.texture).__webglTexture=P,a.get(s.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:y,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(s,P){const y=a.get(s);y.__webglFramebuffer=P,y.__useDefaultFramebuffer=P===void 0};const er=S.createFramebuffer();this.setRenderTarget=function(s,P=0,y=0){z=s,L=P,V=y;let I=null,w=!1,oe=!1;if(s){const se=a.get(s);if(se.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(S.FRAMEBUFFER,se.__webglFramebuffer),B.copy(s.viewport),O.copy(s.scissor),ie=s.scissorTest,ge.viewport(B),ge.scissor(O),ge.setScissorTest(ie),k=-1;return}else if(se.__webglFramebuffer===void 0)R.setupRenderTarget(s);else if(se.__hasExternalTextures)R.rebindTextures(s,a.get(s.texture).__webglTexture,a.get(s.depthTexture).__webglTexture);else if(s.depthBuffer){const Pe=s.depthTexture;if(se.__boundDepthTexture!==Pe){if(Pe!==null&&a.has(Pe)&&(s.width!==Pe.image.width||s.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(s)}}const _e=s.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(oe=!0);const Se=a.get(s).__webglFramebuffer;s.isWebGLCubeRenderTarget?(Array.isArray(Se[P])?I=Se[P][y]:I=Se[P],w=!0):s.samples>0&&R.useMultisampledRTT(s)===!1?I=a.get(s).__webglMultisampledFramebuffer:Array.isArray(Se)?I=Se[y]:I=Se,B.copy(s.viewport),O.copy(s.scissor),ie=s.scissorTest}else B.copy(X).multiplyScalar(ye).floor(),O.copy(j).multiplyScalar(ye).floor(),ie=ne;if(y!==0&&(I=er),ge.bindFramebuffer(S.FRAMEBUFFER,I)&&ge.drawBuffers(s,I),ge.viewport(B),ge.scissor(O),ge.setScissorTest(ie),w){const se=a.get(s.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+P,se.__webglTexture,y)}else if(oe){const se=P;for(let _e=0;_e<s.textures.length;_e++){const Se=a.get(s.textures[_e]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+_e,Se.__webglTexture,y,se)}}else if(s!==null&&y!==0){const se=a.get(s.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,se.__webglTexture,y)}k=-1},this.readRenderTargetPixels=function(s,P,y,I,w,oe,ce,se=0){if(!(s&&s.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=a.get(s).__webglFramebuffer;if(s.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e){ge.bindFramebuffer(S.FRAMEBUFFER,_e);try{const Se=s.textures[se],Pe=Se.format,Ie=Se.type;if(s.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+se),!qe.textureFormatReadable(Pe)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ie)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=s.width-I&&y>=0&&y<=s.height-w&&S.readPixels(P,y,I,w,te.convert(Pe),te.convert(Ie),oe)}finally{const Se=z!==null?a.get(z).__webglFramebuffer:null;ge.bindFramebuffer(S.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(s,P,y,I,w,oe,ce,se=0){if(!(s&&s.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=a.get(s).__webglFramebuffer;if(s.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e)if(P>=0&&P<=s.width-I&&y>=0&&y<=s.height-w){ge.bindFramebuffer(S.FRAMEBUFFER,_e);const Se=s.textures[se],Pe=Se.format,Ie=Se.type;if(s.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+se),!qe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Ee),S.bufferData(S.PIXEL_PACK_BUFFER,oe.byteLength,S.STREAM_READ),S.readPixels(P,y,I,w,te.convert(Pe),te.convert(Ie),0);const We=z!==null?a.get(z).__webglFramebuffer:null;ge.bindFramebuffer(S.FRAMEBUFFER,We);const nt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await sr(S,nt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Ee),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,oe),S.deleteBuffer(Ee),S.deleteSync(nt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(s,P=null,y=0){const I=Math.pow(2,-y),w=Math.floor(s.image.width*I),oe=Math.floor(s.image.height*I),ce=P!==null?P.x:0,se=P!==null?P.y:0;R.setTexture2D(s,0),S.copyTexSubImage2D(S.TEXTURE_2D,y,0,0,ce,se,w,oe),ge.unbindTexture()};const tr=S.createFramebuffer(),nr=S.createFramebuffer();this.copyTextureToTexture=function(s,P,y=null,I=null,w=0,oe=0){let ce,se,_e,Se,Pe,Ie,Ee,We,nt;const et=s.isCompressedTexture?s.mipmaps[oe]:s.image;if(y!==null)ce=y.max.x-y.min.x,se=y.max.y-y.min.y,_e=y.isBox3?y.max.z-y.min.z:1,Se=y.min.x,Pe=y.min.y,Ie=y.isBox3?y.min.z:0;else{const ct=Math.pow(2,-w);ce=Math.floor(et.width*ct),se=Math.floor(et.height*ct),s.isDataArrayTexture?_e=et.depth:s.isData3DTexture?_e=Math.floor(et.depth*ct):_e=1,Se=0,Pe=0,Ie=0}I!==null?(Ee=I.x,We=I.y,nt=I.z):(Ee=0,We=0,nt=0);const ke=te.convert(P.format),ft=te.convert(P.type);let ve;P.isData3DTexture?(R.setTexture3D(P,0),ve=S.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(R.setTexture2DArray(P,0),ve=S.TEXTURE_2D_ARRAY):(R.setTexture2D(P,0),ve=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,P.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,P.unpackAlignment);const _t=S.getParameter(S.UNPACK_ROW_LENGTH),Oe=S.getParameter(S.UNPACK_IMAGE_HEIGHT),St=S.getParameter(S.UNPACK_SKIP_PIXELS),Et=S.getParameter(S.UNPACK_SKIP_ROWS),Bt=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,et.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,et.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Se),S.pixelStorei(S.UNPACK_SKIP_ROWS,Pe),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Ie);const zt=s.isDataArrayTexture||s.isData3DTexture,Xe=P.isDataArrayTexture||P.isData3DTexture;if(s.isDepthTexture){const ct=a.get(s),wt=a.get(P),lt=a.get(ct.__renderTarget),It=a.get(wt.__renderTarget);ge.bindFramebuffer(S.READ_FRAMEBUFFER,lt.__webglFramebuffer),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Xt=0;Xt<_e;Xt++)zt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,a.get(s).__webglTexture,w,Ie+Xt),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,a.get(P).__webglTexture,oe,nt+Xt)),S.blitFramebuffer(Se,Pe,ce,se,Ee,We,ce,se,S.DEPTH_BUFFER_BIT,S.NEAREST);ge.bindFramebuffer(S.READ_FRAMEBUFFER,null),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(w!==0||s.isRenderTargetTexture||a.has(s)){const ct=a.get(s),wt=a.get(P);ge.bindFramebuffer(S.READ_FRAMEBUFFER,tr),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,nr);for(let lt=0;lt<_e;lt++)zt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ct.__webglTexture,w,Ie+lt):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,ct.__webglTexture,w),Xe?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,wt.__webglTexture,oe,nt+lt):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,wt.__webglTexture,oe),w!==0?S.blitFramebuffer(Se,Pe,ce,se,Ee,We,ce,se,S.COLOR_BUFFER_BIT,S.NEAREST):Xe?S.copyTexSubImage3D(ve,oe,Ee,We,nt+lt,Se,Pe,ce,se):S.copyTexSubImage2D(ve,oe,Ee,We,Se,Pe,ce,se);ge.bindFramebuffer(S.READ_FRAMEBUFFER,null),ge.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Xe?s.isDataTexture||s.isData3DTexture?S.texSubImage3D(ve,oe,Ee,We,nt,ce,se,_e,ke,ft,et.data):P.isCompressedArrayTexture?S.compressedTexSubImage3D(ve,oe,Ee,We,nt,ce,se,_e,ke,et.data):S.texSubImage3D(ve,oe,Ee,We,nt,ce,se,_e,ke,ft,et):s.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,oe,Ee,We,ce,se,ke,ft,et.data):s.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,oe,Ee,We,et.width,et.height,ke,et.data):S.texSubImage2D(S.TEXTURE_2D,oe,Ee,We,ce,se,ke,ft,et);S.pixelStorei(S.UNPACK_ROW_LENGTH,_t),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Oe),S.pixelStorei(S.UNPACK_SKIP_PIXELS,St),S.pixelStorei(S.UNPACK_SKIP_ROWS,Et),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Bt),oe===0&&P.generateMipmaps&&S.generateMipmap(ve),ge.unbindTexture()},this.initRenderTarget=function(s){a.get(s).__webglFramebuffer===void 0&&R.setupRenderTarget(s)},this.initTexture=function(s){s.isCubeTexture?R.setTextureCube(s,0):s.isData3DTexture?R.setTexture3D(s,0):s.isDataArrayTexture||s.isCompressedArrayTexture?R.setTexture2DArray(s,0):R.setTexture2D(s,0),ge.unbindTexture()},this.resetState=function(){L=0,V=0,z=null,ge.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(n),t.unpackColorSpace=it._getUnpackColorSpace()}}function Ad(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),l=new Set(Object.keys(e[0].morphAttributes)),r={},c={},h=e[0].morphTargetsRelative,C=new pn;let g=0;for(let A=0;A<e.length;++A){const M=e[A];let p=0;if(t!==(M.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in M.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(M.attributes[_]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". Make sure all geometries have the same number of attributes."),null;if(h!==M.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in M.morphAttributes){if(!l.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+".  .morphAttributes must be consistent throughout all geometries."),null;c[_]===void 0&&(c[_]=[]),c[_].push(M.morphAttributes[_])}if(n){let _;if(t)_=M.index.count;else if(M.attributes.position!==void 0)_=M.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+A+". The geometry must have either an index or a position attribute"),null;C.addGroup(g,_,A),g+=_}}if(t){let A=0;const M=[];for(let p=0;p<e.length;++p){const _=e[p].index;for(let E=0;E<_.count;++E)M.push(_.getX(E)+A);A+=e[p].attributes.position.count}C.setIndex(M)}for(const A in r){const M=Sa(r[A]);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" attribute."),null;C.setAttribute(A,M)}for(const A in c){const M=c[A][0].length;if(M===0)break;C.morphAttributes=C.morphAttributes||{},C.morphAttributes[A]=[];for(let p=0;p<M;++p){const _=[];for(let D=0;D<c[A].length;++D)_.push(c[A][D][p]);const E=Sa(_);if(!E)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+A+" morphAttribute."),null;C.morphAttributes[A].push(E)}}return C}function Sa(e){let n,t,i,l=-1,r=0;for(let g=0;g<e.length;++g){const A=e[g];if(n===void 0&&(n=A.array.constructor),n!==A.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=A.itemSize),t!==A.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=A.normalized),i!==A.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=A.gpuType),l!==A.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=A.count*t}const c=new n(r),h=new ln(c,t,i);let C=0;for(let g=0;g<e.length;++g){const A=e[g];if(A.isInterleavedBufferAttribute){const M=C/t;for(let p=0,_=A.count;p<_;p++)for(let E=0;E<t;E++){const D=A.getComponent(p,E);h.setComponent(p+M,E,D)}}else c.set(A.array,C);C+=A.count*t}return l!==void 0&&(h.gpuType=l),h}const rn=new Ne;function vt(e,n,t,i,l,r){const c=2*Math.PI*l/4,h=Math.max(r-2*l,0),C=Math.PI/4;rn.copy(n),rn[i]=0,rn.normalize();const g=.5*c/(c+h),A=1-rn.angleTo(e)/C;return Math.sign(rn[t])===1?A*g:h/(c+h)+g+g*(1-A)}class $a extends hn{constructor(n=1,t=1,i=1,l=2,r=.1){const c=l*2+1;if(r=Math.min(n/2,t/2,i/2,r),super(1,1,1,c,c,c),this.type="RoundedBoxGeometry",this.parameters={width:n,height:t,depth:i,segments:l,radius:r},c===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const C=new Ne,g=new Ne,A=new Ne(n,t,i).divideScalar(2).subScalar(r),M=this.attributes.position.array,p=this.attributes.normal.array,_=this.attributes.uv.array,E=M.length/6,D=new Ne,f=.5/c;for(let o=0,v=0;o<M.length;o+=3,v+=2)switch(C.fromArray(M,o),g.copy(C),g.x-=Math.sign(g.x)*f,g.y-=Math.sign(g.y)*f,g.z-=Math.sign(g.z)*f,g.normalize(),M[o+0]=A.x*Math.sign(C.x)+g.x*r,M[o+1]=A.y*Math.sign(C.y)+g.y*r,M[o+2]=A.z*Math.sign(C.z)+g.z*r,p[o+0]=g.x,p[o+1]=g.y,p[o+2]=g.z,Math.floor(o/E)){case 0:D.set(1,0,0),_[v+0]=vt(D,g,"z","y",r,i),_[v+1]=1-vt(D,g,"y","z",r,t);break;case 1:D.set(-1,0,0),_[v+0]=1-vt(D,g,"z","y",r,i),_[v+1]=1-vt(D,g,"y","z",r,t);break;case 2:D.set(0,1,0),_[v+0]=1-vt(D,g,"x","z",r,n),_[v+1]=vt(D,g,"z","x",r,i);break;case 3:D.set(0,-1,0),_[v+0]=1-vt(D,g,"x","z",r,n),_[v+1]=1-vt(D,g,"z","x",r,i);break;case 4:D.set(0,0,1),_[v+0]=1-vt(D,g,"x","y",r,n),_[v+1]=1-vt(D,g,"y","x",r,t);break;case 5:D.set(0,0,-1),_[v+0]=vt(D,g,"x","y",r,n),_[v+1]=1-vt(D,g,"y","x",r,t);break}}static fromJSON(n){return new $a(n.width,n.height,n.depth,n.segments,n.radius)}}class Rd extends Ao{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const n=new hn;n.deleteAttribute("uv");const t=new $i({side:ht}),i=new $i,l=new Ro(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const r=new dt(n,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const c=new bo(n,i,6),h=new Co;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),c.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),c.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),c.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),c.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),c.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),c.setMatrixAt(5,h.matrix),this.add(c);const C=new dt(n,qt(50));C.position.set(-16.116,14.37,8.208),C.scale.set(.1,2.428,2.739),this.add(C);const g=new dt(n,qt(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);const A=new dt(n,qt(17));A.position.set(14.904,12.198,-1.832),A.scale.set(.15,4.265,6.331),this.add(A);const M=new dt(n,qt(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);const p=new dt(n,qt(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const _=new dt(n,qt(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){const n=new Set;this.traverse(t=>{t.isMesh&&(n.add(t.geometry),n.add(t.material))});for(const t of n)t.dispose()}}function qt(e){return new Po({color:0,emissive:16777215,emissiveIntensity:e})}export{Ba as ACESFilmicToneMapping,ht as BackSide,hn as BoxGeometry,Pd as CanvasTexture,Ld as CircleGeometry,Qe as Color,Ud as CylinderGeometry,Dd as DirectionalLight,Pt as DoubleSide,wd as DynamicDrawUsage,Id as Fog,Nd as Group,yd as HemisphereLight,Fd as IcosahedronGeometry,bo as InstancedMesh,Jt as Matrix4,dt as Mesh,ir as MeshBasicMaterial,$i as MeshStandardMaterial,Co as Object3D,Wr as PCFSoftShadowMap,Ji as PMREMGenerator,En as PerspectiveCamera,La as PlaneGeometry,Ro as PointLight,Od as Raycaster,Dr as RepeatWrapping,Rd as RoomEnvironment,$a as RoundedBoxGeometry,rr as SRGBColorSpace,Ao as Scene,Bd as SphereGeometry,Gd as TextureLoader,Hd as TorusGeometry,mt as Vector2,Ne as Vector3,Td as WebGLRenderer,Ad as mergeGeometries};
